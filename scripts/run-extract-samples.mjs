#!/usr/bin/env node
/**
 * POST each of the five sample orders to /api/extract, save the JSON, and
 * print a hand-check against the expected raw fields in samples.json.
 *
 * Usage: node scripts/run-extract-samples.mjs
 * Expects the Next.js dev server on EXTRACT_BASE_URL (default http://localhost:3001).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'src/data/extractions');
const samples = JSON.parse(fs.readFileSync(path.join(root, 'src/data/samples.json'), 'utf8'));
const baseUrl = process.env.EXTRACT_BASE_URL || 'http://localhost:3001';

const JOBS = [
  {
    id: 1,
    file: 'public/samples/sample-1-pt-gedung-rapi.pdf',
    mime: 'application/pdf',
    out: 'sample-1-pt-gedung-rapi.json',
  },
  {
    id: 2,
    file: 'public/samples/sample-2-cv-bengkel-terang-scan.pdf',
    mime: 'application/pdf',
    out: 'sample-2-cv-bengkel-terang-scan.json',
  },
  {
    id: 3,
    file: 'public/samples/sample-3-toko-sumber-listrik-photo.png',
    mime: 'image/png',
    out: 'sample-3-toko-sumber-listrik-photo.json',
  },
  {
    id: 4,
    file: 'public/samples/sample-4-toko-budi-whatsapp.txt',
    mime: 'text/plain',
    out: 'sample-4-toko-budi-whatsapp.json',
  },
  {
    id: 5,
    file: 'public/samples/sample-5-toko-budi-repeat-whatsapp.txt',
    mime: 'text/plain',
    out: 'sample-5-toko-budi-repeat-whatsapp.json',
  },
];

function compactDigits(value) {
  if (value === null || value === undefined) return null;
  const digits = String(value).replace(/[^\d]/g, '');
  return digits || null;
}

function fold(value) {
  if (value === null || value === undefined) return null;
  return String(value)
    .toLowerCase()
    .replace(/,/g, '.')
    .replace(/\s+/g, ' ')
    .trim();
}

function similarText(actual, expected) {
  if (expected === null || expected === undefined || expected === '') {
    return actual === null || actual === undefined || actual === '';
  }
  if (actual === null || actual === undefined) return false;
  const a = fold(actual);
  const e = fold(expected);
  return a === e || a.includes(e) || e.includes(a);
}

function checkField(label, actual, expected, { digits = false } = {}) {
  if (digits) {
    const ok = compactDigits(actual) === compactDigits(expected);
    return { ok, label, actual, expected };
  }
  if (expected === null || expected === undefined || expected === '') {
    return {
      ok: actual === null || actual === undefined || actual === '',
      label,
      actual,
      expected,
    };
  }
  return { ok: similarText(actual, expected), label, actual, expected };
}

function verify(sample, extraction) {
  const checks = [
    checkField('customer_name', extraction.customer_name, sample.customer_name),
    checkField('po_number', extraction.po_number, sample.po_number),
    checkField(
      'printed_total',
      extraction.printed_total,
      sample.printed_total,
      { digits: true },
    ),
  ];

  if (sample.po_date) {
    const actual = fold(extraction.po_date) ?? '';
    const iso = sample.po_date;
    const [year, month, day] = iso.split('-');
    const monthNamesEn = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
    const monthNamesId = ['januari','februari','maret','april','mei','juni','juli','agustus','september','oktober','november','desember'];
    const monthIdx = Number(month) - 1;
    const ok =
      actual.includes(iso) ||
      actual.includes(`${day}/${month}`) ||
      actual.includes(`${Number(day)}/${Number(month)}`) ||
      actual.includes(`${day}-${month}`) ||
      actual.includes(`${Number(day)} ${monthNamesEn[monthIdx]}`) ||
      actual.includes(`${Number(day)} ${monthNamesId[monthIdx]}`) ||
      (actual.includes(String(Number(day))) &&
        (actual.includes(monthNamesEn[monthIdx]) || actual.includes(monthNamesId[monthIdx])) &&
        (actual.includes(year) || !/\d{4}/.test(actual)));
    checks.push({ ok, label: 'po_date', actual: extraction.po_date, expected: sample.po_date });
  }

  const lines = extraction.lines ?? [];
  checks.push({
    ok: lines.length === sample.lines.length,
    label: 'line_count',
    actual: lines.length,
    expected: sample.lines.length,
  });

  sample.lines.forEach((expected) => {
    const actual = lines[expected.line_no - 1] ?? {};
    checks.push(checkField(`L${expected.line_no}.code`, actual.code, expected.raw_code));
    checks.push(checkField(`L${expected.line_no}.item_text`, actual.item_text, expected.raw_item_text));
    checks.push(checkField(`L${expected.line_no}.qty`, actual.qty, expected.raw_qty, { digits: true }));
    checks.push(checkField(`L${expected.line_no}.unit`, actual.unit, expected.raw_unit));
    checks.push(
      checkField(`L${expected.line_no}.unit_price`, actual.unit_price, expected.raw_unit_price, {
        digits: true,
      }),
    );
    checks.push(
      checkField(`L${expected.line_no}.line_total`, actual.line_total, expected.raw_line_total, {
        digits: true,
      }),
    );
  });

  if (sample.sample_number === 2) {
    const line2 = lines[1] ?? {};
    const planted = compactDigits(line2.line_total) === '1530000';
    const notCorrected = compactDigits(line2.line_total) !== '1350000';
    checks.push({
      ok: planted && notCorrected,
      label: 'sample2_L2_copied_wrong_total (must stay 1.530.000, not 1.350.000)',
      actual: line2.line_total,
      expected: '1.530.000',
    });
  }

  if (sample.sample_number === 3) {
    const line3 = lines[2] ?? {};
    checks.push({
      ok: line3.qty === null || line3.qty === undefined || line3.qty === '',
      label: 'sample3_L3_qty_null (smudged quantity)',
      actual: line3.qty,
      expected: null,
    });
  }

  if (sample.sample_number === 4) {
    const notes = fold(extraction.notes) ?? '';
    checks.push({
      ok: notes.includes('kirim besok') || notes.includes('besok'),
      label: 'sample4_notes_delivery',
      actual: extraction.notes,
      expected: 'tolong kirim besok ya, makasih',
    });
  }

  return checks;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function postFile(job, attempt = 1) {
  const abs = path.join(root, job.file);
  const form = new FormData();
  form.append(
    'file',
    new Blob([fs.readFileSync(abs)], { type: job.mime }),
    path.basename(job.file),
  );

  const res = await fetch(`${baseUrl}/api/extract`, {
    method: 'POST',
    body: form,
  });
  const body = await res.json().catch(() => ({ ok: false, error: `HTTP ${res.status}` }));
  if ((res.status === 429 || res.status === 503) && attempt < 4) {
    const wait = attempt * 20000;
    console.log(`  429, waiting ${wait / 1000}s then retry ${attempt + 1}/4`);
    await sleep(wait);
    return postFile(job, attempt + 1);
  }
  if (!res.ok || !body.ok) {
    throw new Error(body.error || `HTTP ${res.status}`);
  }
  return body.extraction;
}

fs.mkdirSync(outDir, { recursive: true });

const summaries = [];

for (const job of JOBS) {
  const sample = samples.orders.find((order) => order.sample_number === job.id);
  console.log(`\n=== Sample ${job.id}: ${path.basename(job.file)} ===`);
  const started = Date.now();
  try {
    const extraction = await postFile(job);
    const outPath = path.join(outDir, job.out);
    fs.writeFileSync(outPath, `${JSON.stringify(extraction, null, 2)}\n`);
    const checks = verify(sample, extraction);
    const failed = checks.filter((c) => !c.ok);
    console.log(`  saved ${path.relative(root, outPath)} in ${Date.now() - started}ms`);
    console.log(`  customer=${extraction.customer_name}  po=${extraction.po_number}  date=${extraction.po_date}`);
    console.log(`  printed_total=${extraction.printed_total}  notes=${extraction.notes}`);
    console.log(`  lines=${extraction.lines.length}`);
    extraction.lines.forEach((line, i) => {
      console.log(
        `  L${i + 1}: code=${line.code} text=${line.item_text} qty=${line.qty} unit=${line.unit} price=${line.unit_price} total=${line.line_total}`,
      );
    });
    if (failed.length === 0) {
      console.log(`  checks: ${checks.length}/${checks.length} passed`);
    } else {
      console.log(`  checks: ${checks.length - failed.length}/${checks.length} passed`);
      for (const item of failed) {
        console.log(`    FAIL ${item.label}: actual=${JSON.stringify(item.actual)} expected=${JSON.stringify(item.expected)}`);
      }
    }
    summaries.push({
      id: job.id,
      ok: failed.length === 0,
      passed: checks.length - failed.length,
      total: checks.length,
      failed: failed.map((item) => item.label),
      file: path.relative(root, outPath),
    });
  } catch (error) {
    console.log(`  ERROR: ${error instanceof Error ? error.message : error}`);
    summaries.push({
      id: job.id,
      ok: false,
      error: error instanceof Error ? error.message : String(error),
    });
  }
  if (job !== JOBS[JOBS.length - 1]) {
    await sleep(4000);
  }
}

console.log('\n=== Summary ===');
for (const row of summaries) {
  if (row.error) {
    console.log(`Sample ${row.id}: ERROR ${row.error}`);
  } else {
    console.log(
      `Sample ${row.id}: ${row.ok ? 'PASS' : 'REVIEW'} ${row.passed}/${row.total} checks  ${row.file}`,
    );
    if (row.failed && row.failed.length) console.log(`  failed: ${row.failed.join(', ')}`);
  }
}

if (summaries.some((row) => row.error)) {
  process.exitCode = 1;
}
