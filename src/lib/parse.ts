export type NumberFormat = 'id' | 'en';

export interface ParsedUnit {
  /** Unit text as the customer wrote it. */
  written: string;
  /** Known alias, or the written form when the unit is new. */
  canonical: string;
  known: boolean;
  /** How many canonical units are in one written unit (lusin = 12 pcs). */
  factor: number;
}

export interface ParsedLineAmounts {
  qty: number | null;
  unit: ParsedUnit | null;
  unitPrice: number | null;
  lineTotal: number | null;
  qtyUnreadable: boolean;
}

const KNOWN_UNITS: Record<string, { canonical: string; factor: number }> = {
  pcs: { canonical: 'pcs', factor: 1 },
  bh: { canonical: 'pcs', factor: 1 },
  buah: { canonical: 'pcs', factor: 1 },
  rol: { canonical: 'roll', factor: 1 },
  roll: { canonical: 'roll', factor: 1 },
  dus: { canonical: 'box', factor: 1 },
  box: { canonical: 'box', factor: 1 },
  kotak: { canonical: 'box', factor: 1 },
  btg: { canonical: 'batang', factor: 1 },
  batang: { canonical: 'batang', factor: 1 },
  lusin: { canonical: 'pcs', factor: 12 },
};

function prepareNumeric(raw: string): string {
  let value = raw.trim();
  value = value.replace(/[()]/g, '');
  value = value.replace(/(?:^|[\s])(?:rp|idr)(?:\s|$)/gi, '');
  value = value.replace(/^(?:rp|idr)/i, '');
  value = value.replace(/\s+/g, '');
  value = value.replace(/,-\s*$/, '');
  value = value.replace(/-+$/, '');
  return value;
}

/**
 * Guess whether a single numeric string uses Indonesian (1.100.000 / 1,5)
 * or English (1,100,000 / 1.5) separators.
 */
export function detectNumberFormat(raw: string): NumberFormat {
  const value = prepareNumeric(raw);
  const lastComma = value.lastIndexOf(',');
  const lastDot = value.lastIndexOf('.');

  if (lastComma !== -1 && lastDot !== -1) {
    return lastComma > lastDot ? 'id' : 'en';
  }
  if (lastComma !== -1) {
    const fraction = value.length - lastComma - 1;
    return fraction > 0 && fraction <= 2 ? 'id' : 'en';
  }
  if (lastDot !== -1) {
    const dots = (value.match(/\./g) ?? []).length;
    if (dots > 1) return 'id';
    const fraction = value.length - lastDot - 1;
    return fraction > 0 && fraction <= 2 ? 'en' : 'id';
  }
  return 'id';
}

/**
 * Parse a number that may use Indonesian or English grouping and decimals.
 * Returns null when the value is missing or unreadable (for example a letter O).
 */
export function parseNumber(
  raw: string | number | null | undefined,
  format: NumberFormat | 'auto' = 'auto',
): number | null {
  if (raw === null || raw === undefined) return null;
  if (typeof raw === 'number') {
    return Number.isFinite(raw) ? raw : null;
  }

  const trimmed = String(raw).trim();
  if (!trimmed || trimmed === '-' || trimmed.toLowerCase() === 'null') {
    return null;
  }

  const prepared = prepareNumeric(trimmed);
  if (!prepared) return null;
  if (!/^\d+(?:[.,]\d+)*$/.test(prepared)) return null;

  const chosen = format === 'auto' ? detectNumberFormat(prepared) : format;
  const normalised =
    chosen === 'id'
      ? prepared.replace(/\./g, '').replace(',', '.')
      : prepared.replace(/,/g, '');
  const value = Number(normalised);
  return Number.isFinite(value) ? value : null;
}

/** Parse an IDR amount to a whole rupiah value. */
export function parseMoney(
  raw: string | number | null | undefined,
  format: NumberFormat | 'auto' = 'auto',
): number | null {
  const value = parseNumber(raw, format);
  if (value === null) return null;
  return Math.round(value);
}

/** Parse a quantity, keeping a decimal when the customer wrote one. */
export function parseQty(
  raw: string | number | null | undefined,
  format: NumberFormat | 'auto' = 'auto',
): number | null {
  const value = parseNumber(raw, format);
  if (value === null) return null;
  return value;
}

export function parseUnit(raw: string | null | undefined): ParsedUnit | null {
  if (raw === null || raw === undefined) return null;
  const written = raw.trim();
  if (!written) return null;
  const known = KNOWN_UNITS[written.toLowerCase()];
  if (!known) {
    return { written, canonical: written, known: false, factor: 1 };
  }
  return {
    written,
    canonical: known.canonical,
    known: true,
    factor: known.factor,
  };
}

export function parseLineAmounts(input: {
  raw_qty?: string | null;
  raw_unit?: string | null;
  raw_unit_price?: string | null;
  raw_line_total?: string | null;
}): ParsedLineAmounts {
  const rawQty = input.raw_qty ?? null;
  const qtyMissing = rawQty === null || rawQty.trim() === '';
  const qty = qtyMissing ? null : parseQty(rawQty);
  return {
    qty,
    unit: parseUnit(input.raw_unit),
    unitPrice: parseMoney(input.raw_unit_price),
    lineTotal: parseMoney(input.raw_line_total),
    qtyUnreadable: qtyMissing || (!qtyMissing && qty === null),
  };
}
