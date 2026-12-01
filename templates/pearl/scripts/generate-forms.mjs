#!/usr/bin/env node
/**
 * Generates the placeholder patient-form PDFs in public/forms/.
 *
 * These are simple, dependency-free sample documents so the "Patient forms"
 * downloads work out of the box. Replace them with your practice's real forms
 * (same file names, or update src/content/forms.yaml) before launch.
 *
 * Usage: npm run forms
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'forms');
const practice = 'Seaglass Dental Studio';

/** Each form: a title, an intro paragraph and one or more pages of fields. */
const forms = [
  {
    file: 'new-patient-registration.pdf',
    title: 'New patient registration',
    intro: 'Welcome! Please complete this form before your first visit, or bring it with you.',
    pages: [
      [
        { section: 'About you' },
        'Full name',
        'Preferred name and pronouns (optional)',
        'Date of birth',
        'Home address',
        'Mobile phone',
        'Email',
        { section: 'Emergency contact' },
        'Name and relationship',
        'Phone',
        { section: 'Keeping in touch' },
        { check: ['Text reminders', 'Email reminders', 'Phone call reminders'] },
        'Preferred language',
        { section: 'Insurance (if any)' },
        'Insurance company and plan',
        'Subscriber name and date of birth',
      ],
    ],
  },
  {
    file: 'health-history.pdf',
    title: 'Health history questionnaire',
    intro: 'Your answers help us care for you safely. They are kept confidential as part of your patient record.',
    pages: [
      [
        { section: 'Medications & allergies' },
        'Medications you take (including supplements)',
        ' ',
        'Allergies (medicines, latex, foods)',
        ' ',
        { section: 'Do you have, or have you had' },
        { check: ['Heart condition', 'High blood pressure', 'Diabetes', 'Asthma or lung disease'] },
        { check: ['Bleeding disorder', 'Joint replacement', 'Pregnancy', 'Other (please describe)'] },
        'Details',
        ' ',
        { section: 'Your physician' },
        'Name and phone',
      ],
      [
        { section: 'Your dental history' },
        'Date of your last dental visit',
        'Anything that worries you about dental visits?',
        ' ',
        { check: ['Sensitive teeth', 'Bleeding gums', 'Jaw clicking or pain', 'Grinding or clenching'] },
        { section: 'Comfort' },
        { check: ['Headphones', 'Weighted blanket', 'Extra time', 'Numbing gel before cleaning'] },
        { section: 'Signature' },
        'Signature',
        'Date',
      ],
    ],
  },
  {
    file: 'consent-and-financial-policy.pdf',
    title: 'Consent & financial policy',
    intro: 'Please read and sign. Ask us about anything that is unclear.',
    pages: [
      [
        { section: 'Treatment consent' },
        { text: 'I consent to examination, x-rays and preventive care. Any further treatment will be explained, with options, risks and fees, before I agree to it.' },
        { section: 'Fees and insurance' },
        { text: 'Fees are due at the time of service unless other arrangements are made. We will estimate your insurance share and file claims on your behalf; you are responsible for any balance.' },
        { section: 'Cancellations' },
        { text: 'Please give us at least 24 hours notice if you need to change an appointment.' },
        { section: 'Signature' },
        'Patient (or guardian) name',
        'Signature',
        'Date',
      ],
    ],
  },
  {
    file: 'privacy-acknowledgement.pdf',
    title: 'Privacy practices acknowledgement',
    intro: 'We are required to offer you our Notice of Privacy Practices.',
    pages: [
      [
        { text: 'I acknowledge that I have been offered a copy of the Notice of Privacy Practices of the practice, which describes how my health information may be used and disclosed.' },
        'Patient name',
        'Signature',
        'Date',
        { section: 'For office use' },
        { text: 'If the patient declined to sign, describe the good-faith effort made to obtain acknowledgement:' },
        ' ',
        'Staff initials',
      ],
    ],
  },
];

const esc = (s) => s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

/** Naive word wrap for Helvetica at a given size (average glyph width). */
function wrap(text, size, width) {
  const max = Math.floor(width / (size * 0.5));
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > max) {
      lines.push(line.trim());
      line = w;
    } else line += ` ${w}`;
  }
  if (line.trim()) lines.push(line.trim());
  return lines;
}

function pageStream(form, items, pageIndex, pageCount) {
  const ops = [];
  const W = 612;
  const left = 56;
  const width = W - left * 2;
  let y = 792 - 56;

  // Header band
  ops.push('0.043 0.463 0.427 rg', `0 ${792 - 12} ${W} 12 re f`);
  ops.push('0.067 0.161 0.176 rg');
  ops.push(`BT /F2 11 Tf ${left} ${y} Td (${esc(practice.toUpperCase())}) Tj ET`);
  ops.push(`BT /F1 9 Tf ${W - left - 90} ${y} Td (Page ${pageIndex + 1} of ${pageCount}) Tj ET`);
  y -= 34;
  ops.push(`BT /F2 22 Tf ${left} ${y} Td (${esc(form.title)}) Tj ET`);
  y -= 22;
  if (pageIndex === 0) {
    ops.push('0.278 0.392 0.408 rg');
    for (const line of wrap(form.intro, 11, width)) {
      ops.push(`BT /F1 11 Tf ${left} ${y} Td (${esc(line)}) Tj ET`);
      y -= 15;
    }
    ops.push('0.067 0.161 0.176 rg');
  }
  y -= 10;

  for (const item of items) {
    if (typeof item === 'string') {
      // Labelled answer line
      if (item.trim()) ops.push(`BT /F1 10 Tf ${left} ${y} Td (${esc(item)}) Tj ET`);
      y -= 20;
      ops.push('0.72 0.79 0.79 RG 0.8 w', `${left} ${y + 4} m ${left + width} ${y + 4} l S`);
      y -= 14;
    } else if (item.section) {
      y -= 6;
      ops.push('1 0.541 0.42 rg', `${left} ${y - 1} 4 12 re f`, '0.067 0.161 0.176 rg');
      ops.push(`BT /F2 12 Tf ${left + 12} ${y} Td (${esc(item.section)}) Tj ET`);
      y -= 22;
    } else if (item.check) {
      let x = left;
      for (const label of item.check) {
        ops.push('0.47 0.55 0.56 RG 0.9 w', `${x} ${y - 2} 10 10 re S`);
        ops.push(`BT /F1 10 Tf ${x + 16} ${y} Td (${esc(label)}) Tj ET`);
        x += width / item.check.length;
      }
      y -= 24;
    } else if (item.text) {
      for (const line of wrap(item.text, 10.5, width)) {
        ops.push(`BT /F1 10.5 Tf ${left} ${y} Td (${esc(line)}) Tj ET`);
        y -= 15;
      }
      y -= 8;
    }
  }

  // Footer
  ops.push('0.278 0.392 0.408 rg');
  ops.push(`BT /F1 8.5 Tf ${left} 40 Td (${esc('Sample form supplied with the Pearl website template. Replace this file with your practice’s own form.'.replace('’', "'"))}) Tj ET`);
  return ops.join('\n');
}

function buildPdf(form) {
  const objects = [];
  const add = (body) => {
    objects.push(body);
    return objects.length;
  };
  const catalog = add(null);
  const pagesObj = add(null);
  const fontRegular = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  const fontBold = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const pageIds = [];
  form.pages.forEach((items, i) => {
    const stream = pageStream(form, items, i, form.pages.length);
    const contents = add(`<< /Length ${Buffer.byteLength(stream, 'latin1')} >>\nstream\n${stream}\nendstream`);
    pageIds.push(
      add(
        `<< /Type /Page /Parent ${pagesObj} 0 R /MediaBox [0 0 612 792] /Contents ${contents} 0 R /Resources << /Font << /F1 ${fontRegular} 0 R /F2 ${fontBold} 0 R >> >> >>`,
      ),
    );
  });
  objects[catalog - 1] = `<< /Type /Catalog /Pages ${pagesObj} 0 R /Lang (en-US) >>`;
  objects[pagesObj - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;
  const info = add(`<< /Title (${esc(`${form.title} - ${practice} (sample)`)}) /Author (${esc(practice)}) /Producer (Pearl template by Formwork) >>`);

  let pdf = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
  const offsets = [];
  objects.forEach((body, i) => {
    offsets.push(Buffer.byteLength(pdf, 'latin1'));
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xref = Buffer.byteLength(pdf, 'latin1');
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const off of offsets) pdf += `${String(off).padStart(10, '0')} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalog} 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(pdf, 'latin1');
}

await mkdir(outDir, { recursive: true });
for (const form of forms) {
  const pdf = buildPdf(form);
  await writeFile(path.join(outDir, form.file), pdf);
  console.log(`✓ public/forms/${form.file} (${(pdf.length / 1024).toFixed(1)} KB, ${form.pages.length} page${form.pages.length > 1 ? 's' : ''})`);
}
