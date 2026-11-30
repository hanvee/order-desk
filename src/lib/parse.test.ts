import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { checkExtraction } from './math';
import { detectNumberFormat, parseMoney, parseNumber, parseQty, parseUnit } from './parse';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');

function loadExtraction(name: string) {
  const file = path.join(root, 'src/data/extractions', name);
  return JSON.parse(readFileSync(file, 'utf8')) as {
    printed_total: string | null;
    lines: Array<{
      qty: string | null;
      unit: string | null;
      unit_price: string | null;
      line_total: string | null;
    }>;
  };
}

describe('parseMoney', () => {
  it('parses Rp 1.100.000,- as 1100000', () => {
    assert.equal(parseMoney('Rp 1.100.000,-'), 1100000);
  });

  it('parses Indonesian and English thousand separators', () => {
    assert.equal(parseMoney('1.100.000'), 1100000);
    assert.equal(parseMoney('1,100,000'), 1100000);
    assert.equal(parseMoney('Rp1.100.000'), 1100000);
    assert.equal(parseMoney('18,500'), 18500);
    assert.equal(parseMoney('18.500'), 18500);
    assert.equal(parseMoney('22.000'), 22000);
    assert.equal(parseMoney('7.500'), 7500);
    assert.equal(parseMoney('9,486,000'), 9486000);
    assert.equal(parseMoney('3.783.000'), 3783000);
    assert.equal(parseMoney('1.530.000'), 1530000);
  });

  it('parses comma and dot decimals', () => {
    assert.equal(parseNumber('1,5'), 1.5);
    assert.equal(parseNumber('1.5'), 1.5);
    assert.equal(parseMoney('1.100,50'), 1101);
    assert.equal(parseMoney('1,100.50'), 1101);
  });

  it('returns null for missing or unreadable values', () => {
    assert.equal(parseMoney(null), null);
    assert.equal(parseMoney(''), null);
    assert.equal(parseMoney('-'), null);
    assert.equal(parseMoney('1.1OO.000'), null);
  });
});

describe('parseQty', () => {
  it('parses whole and decimal quantities', () => {
    assert.equal(parseQty('10'), 10);
    assert.equal(parseQty('1,5'), 1.5);
    assert.equal(parseQty('1.5'), 1.5);
    assert.equal(parseQty(null), null);
  });
});

describe('parseUnit', () => {
  it('keeps the written unit and records known aliases', () => {
    assert.deepEqual(parseUnit('rol'), {
      written: 'rol',
      canonical: 'roll',
      known: true,
      factor: 1,
    });
    assert.deepEqual(parseUnit('bh'), {
      written: 'bh',
      canonical: 'pcs',
      known: true,
      factor: 1,
    });
    assert.deepEqual(parseUnit('lusin'), {
      written: 'lusin',
      canonical: 'pcs',
      known: true,
      factor: 12,
    });
    assert.deepEqual(parseUnit('set'), {
      written: 'set',
      canonical: 'set',
      known: false,
      factor: 1,
    });
  });
});

describe('detectNumberFormat', () => {
  it('detects Indonesian and English formats', () => {
    assert.equal(detectNumberFormat('1.100.000'), 'id');
    assert.equal(detectNumberFormat('1,100,000'), 'en');
    assert.equal(detectNumberFormat('1,5'), 'id');
    assert.equal(detectNumberFormat('1.5'), 'en');
  });
});

describe('math checks on the five sample extractions', () => {
  it('Sample 1: six lines, math agrees, printed total 9,486,000', () => {
    const checked = checkExtraction(loadExtraction('sample-1-pt-gedung-rapi.json'));
    assert.equal(checked.lines.length, 6);
    assert.ok(checked.lines.every((line) => line.kind === 'ok'));
    assert.equal(checked.printedTotal, 9486000);
    assert.equal(checked.computedTotal, 9486000);
    assert.equal(checked.mismatch, false);
  });

  it('Sample 2: line 2 is a math error, order totals differ by 180,000', () => {
    const checked = checkExtraction(loadExtraction('sample-2-cv-bengkel-terang-scan.json'));
    assert.equal(checked.lines.length, 5);
    assert.equal(checked.lines[1].kind, 'mismatch');
    assert.equal(checked.lines[1].stateHint, 'error');
    assert.equal(checked.lines[1].printedLineTotal, 1530000);
    assert.equal(checked.lines[1].expectedLineTotal, 1350000);
    assert.match(checked.lines[1].reason ?? '', /1\.530\.000/);
    assert.match(checked.lines[1].reason ?? '', /1\.350\.000/);
    assert.ok(checked.lines.filter((_, index) => index !== 1).every((line) => line.kind === 'ok'));
    assert.equal(checked.printedTotal, 3783000);
    assert.equal(checked.computedTotal, 3603000);
    assert.equal(checked.difference, 180000);
    assert.equal(checked.mismatch, true);
  });

  it('Sample 3: line 3 quantity is unreadable and needs review', () => {
    const checked = checkExtraction(loadExtraction('sample-3-toko-sumber-listrik-photo.json'));
    assert.equal(checked.lines.length, 5);
    assert.equal(checked.lines[2].kind, 'unreadable_qty');
    assert.equal(checked.lines[2].qty, null);
    assert.equal(checked.lines[2].stateHint, 'unsure');
    assert.match(checked.lines[2].reason ?? '', /unreadable/i);
    assert.ok(checked.lines.every((line) => line.kind !== 'mismatch'));
    assert.equal(checked.computedTotal, null);
    assert.equal(checked.mismatch, false);
  });

  it('Sample 4: quantities parse, units stay as written, no printed prices to check', () => {
    const extraction = loadExtraction('sample-4-toko-budi-whatsapp.json');
    const checked = checkExtraction(extraction);
    assert.equal(checked.lines.length, 5);
    assert.deepEqual(
      checked.lines.map((line) => line.qty),
      [5, 2, 10, 20, 3],
    );
    assert.deepEqual(
      extraction.lines.map((line) => line.unit),
      ['rol', 'rol', 'bh', 'pcs', 'dus'],
    );
    assert.ok(checked.lines.every((line) => line.kind === 'incomplete'));
    assert.equal(checked.mismatch, false);
  });

  it('Sample 5: quantities parse and units stay as written', () => {
    const extraction = loadExtraction('sample-5-toko-budi-repeat-whatsapp.json');
    const checked = checkExtraction(extraction);
    assert.equal(checked.lines.length, 5);
    assert.deepEqual(
      checked.lines.map((line) => line.qty),
      [8, 3, 2, 6, 10],
    );
    assert.deepEqual(
      extraction.lines.map((line) => line.unit),
      ['rol', 'rol', 'dus', 'bh', 'rol'],
    );
    assert.ok(checked.lines.every((line) => line.kind === 'incomplete'));
  });
});
