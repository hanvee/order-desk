import { formatIdr } from './format';
import {
  parseLineAmounts,
  parseMoney,
  type ParsedLineAmounts,
} from './parse';
import type { LineState } from './supabase/types';

export type MathLineKind = 'ok' | 'mismatch' | 'unreadable_qty' | 'incomplete';

export interface LineMathCheck {
  kind: MathLineKind;
  qty: number | null;
  unitPrice: number | null;
  printedLineTotal: number | null;
  expectedLineTotal: number | null;
  reason: string | null;
  stateHint: LineState | null;
}

export interface OrderMathCheck {
  printedTotal: number | null;
  computedTotal: number | null;
  difference: number | null;
  mismatch: boolean;
  reason: string | null;
  lines: LineMathCheck[];
}

function lineTotalReason(printed: number, qty: number, unitPrice: number, expected: number) {
  return `Line total ${formatIdr(printed)} \u2260 ${qty} \u00d7 ${formatIdr(unitPrice)} = ${formatIdr(expected)}.`;
}

function orderTotalReason(printed: number, computed: number) {
  const difference = Math.abs(printed - computed);
  return `Printed total ${formatIdr(printed)}. Computed total ${formatIdr(computed)}. Difference ${formatIdr(difference)}. Check with the customer.`;
}

export function expectedLineTotal(qty: number | null, unitPrice: number | null): number | null {
  if (qty === null || unitPrice === null) return null;
  return Math.round(qty * unitPrice);
}

export function checkLineMath(amounts: ParsedLineAmounts): LineMathCheck {
  const expected = expectedLineTotal(amounts.qty, amounts.unitPrice);
  const base = {
    qty: amounts.qty,
    unitPrice: amounts.unitPrice,
    printedLineTotal: amounts.lineTotal,
    expectedLineTotal: expected,
  };

  if (amounts.qtyUnreadable) {
    return {
      ...base,
      kind: 'unreadable_qty',
      reason: 'Quantity is unreadable. Please type it or mark Ask customer.',
      stateHint: 'unsure',
    };
  }

  if (expected === null || amounts.lineTotal === null) {
    return { ...base, kind: 'incomplete', reason: null, stateHint: null };
  }

  if (expected !== amounts.lineTotal) {
    return {
      ...base,
      kind: 'mismatch',
      reason: lineTotalReason(amounts.lineTotal, amounts.qty as number, amounts.unitPrice as number, expected),
      stateHint: 'error',
    };
  }

  return { ...base, kind: 'ok', reason: null, stateHint: null };
}

export function checkOrderMath(
  lines: ParsedLineAmounts[],
  printedTotalRaw: string | number | null | undefined,
): OrderMathCheck {
  const lineChecks = lines.map((line) => checkLineMath(line));

  // Computed total is the sum of qty × unit price, not the sum of printed line totals.
  const pricedLines = lines.filter((line) => line.unitPrice !== null);
  const computed =
    pricedLines.length > 0 && pricedLines.every((line) => !line.qtyUnreadable && line.qty !== null)
      ? pricedLines.reduce((sum, line) => sum + (expectedLineTotal(line.qty, line.unitPrice) as number), 0)
      : null;
  const printedTotal =
    typeof printedTotalRaw === 'number' && Number.isFinite(printedTotalRaw)
      ? Math.round(printedTotalRaw)
      : parseMoney(printedTotalRaw);
  const mismatch =
    printedTotal !== null && computed !== null && printedTotal !== computed;
  const difference =
    printedTotal !== null && computed !== null ? Math.abs(printedTotal - computed) : null;

  return {
    printedTotal,
    computedTotal: computed,
    difference,
    mismatch,
    reason: mismatch && printedTotal !== null && computed !== null
      ? orderTotalReason(printedTotal, computed)
      : null,
    lines: lineChecks,
  };
}

export interface ExtractionLike {
  printed_total?: string | number | null;
  lines: Array<{
    qty?: string | number | null;
    unit?: string | null;
    unit_price?: string | number | null;
    line_total?: string | number | null;
    raw_qty?: string | null;
    raw_unit?: string | null;
    raw_unit_price?: string | null;
    raw_line_total?: string | null;
  }>;
}

export function amountsFromExtractionLine(
  line: ExtractionLike['lines'][number],
): ParsedLineAmounts {
  return parseLineAmounts({
    raw_qty: line.raw_qty ?? (line.qty == null ? null : String(line.qty)),
    raw_unit: line.raw_unit ?? line.unit ?? null,
    raw_unit_price:
      line.raw_unit_price ?? (line.unit_price == null ? null : String(line.unit_price)),
    raw_line_total:
      line.raw_line_total ?? (line.line_total == null ? null : String(line.line_total)),
  });
}

export function checkExtraction(extraction: ExtractionLike): OrderMathCheck {
  return checkOrderMath(
    extraction.lines.map(amountsFromExtractionLine),
    extraction.printed_total ?? null,
  );
}

export interface MathLineFields {
  raw_qty: string | null;
  raw_unit: string | null;
  raw_unit_price: string | null;
  raw_line_total: string | null;
  qty: number | null;
  unit_price: number | null;
  line_total: number | null;
  state: LineState;
  reasons: string[];
}

function upsertReason(reasons: string[], reason: string) {
  const without = reasons.filter(
    (item) =>
      !item.startsWith('Line total ') &&
      !item.startsWith('Quantity is unreadable'),
  );
  return [reason, ...without];
}

/**
 * Overlay parser/math results onto an order loaded from the database.
 * Keeps catalogue-filled prices when the customer did not print a price.
 * Math errors become red; an unreadable quantity becomes yellow unless the
 * line is already red or marked ask-customer.
 */
export function applyMathChecksToOrder<
  TLine extends MathLineFields,
  TOrder extends { printed_total: number | null; computed_total: number | null; lines: TLine[] },
>(order: TOrder): TOrder {
  const amounts = order.lines.map((line) =>
    parseLineAmounts({
      raw_qty: line.raw_qty,
      raw_unit: line.raw_unit,
      raw_unit_price: line.raw_unit_price,
      raw_line_total: line.raw_line_total,
    }),
  );
  const checked = checkOrderMath(amounts, order.printed_total);

  const lines = order.lines.map((line, index) => {
    const parsed = amounts[index];
    const check = checked.lines[index];
    let state = line.state;
    let reasons = [...line.reasons];

    if (check.kind === 'mismatch' && check.reason) {
      state = 'error';
      reasons = upsertReason(reasons, check.reason);
    } else if (check.kind === 'unreadable_qty' && check.reason) {
      if (state !== 'error' && state !== 'ask_customer') {
        state = 'unsure';
      }
      reasons = upsertReason(reasons, check.reason);
    }

    return {
      ...line,
      qty: line.qty ?? parsed.qty,
      unit_price: line.unit_price ?? parsed.unitPrice,
      line_total: line.line_total ?? parsed.lineTotal,
      state,
      reasons,
    };
  });

  return {
    ...order,
    printed_total: order.printed_total ?? checked.printedTotal,
    computed_total:
      checked.computedTotal !== null ? checked.computedTotal : order.computed_total,
    lines,
  };
}
