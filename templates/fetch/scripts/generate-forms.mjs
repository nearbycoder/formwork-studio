#!/usr/bin/env node
/**
 * Generates the placeholder client-form PDFs in public/forms/.
 *
 * Simple, dependency-free sample documents so the "Forms to fill in" downloads
 * on the New clients page work out of the box. Replace them with your
 * practice's real forms (same file names, or update src/content/forms.yaml)
 * before launch.
 *
 * Usage: npm run forms
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'forms');
const practice = 'Puddle Lane Veterinary Clinic & Grooming';
const contact = '2140 Puddle Lane, Denver, CO 80211  ·  (303) 555-0142  ·  hello@puddlelane.example';

/** Each form: a title, an intro and a list of rows (section headings, fields, checkbox rows). */
const forms = [
  {
    file: 'new-client-registration.pdf',
    title: 'New client registration',
    intro: 'Welcome to the pack! Please complete this form before your first visit, or bring it with you.',
    rows: [
      { section: 'About you' },
      'Full name',
      'Address',
      'Mobile phone',
      'Email',
      'Second contact (name and phone)',
      { check: ['Text reminders', 'Email reminders', 'Phone call reminders'] },
      { section: 'About your pet' },
      "Pet's name",
      'Species and breed',
      'Date of birth (or approximate age)',
      { check: ['Male', 'Female', 'Neutered / spayed'] },
      'Colour and markings',
      'Microchip number (if known)',
      'Previous veterinary practice',
      { section: 'Signature' },
      'Signature',
      'Date',
    ],
  },
  {
    file: 'records-transfer-request.pdf',
    title: 'Records transfer request',
    intro: 'Sign once and we will ask your previous veterinary practice to send your pet’s history to us.',
    rows: [
      { section: 'Owner' },
      'Full name',
      'Phone',
      'Email',
      { section: 'Pet' },
      "Pet's name",
      'Species and breed',
      { section: 'Previous practice' },
      'Practice name',
      'Phone or email',
      { section: 'Authorisation' },
      'I authorise the release of my pet’s complete medical records to Puddle Lane.',
      'Signature',
      'Date',
    ],
  },
  {
    file: 'grooming-consent.pdf',
    title: 'Grooming consent',
    intro: 'Helps our groomers plan a calm, comfortable session for your pet.',
    rows: [
      { section: 'Pet' },
      "Pet's name",
      'Breed and coat type',
      { check: ['Bath and tidy', 'Full groom', 'Nail trim only', 'De-matting'] },
      'Preferred style or length',
      { section: 'Comfort and health' },
      { check: ['Nervous with dryers', 'Sensitive paws', 'Sore joints', 'Skin allergies'] },
      'Anything else we should know',
      { section: 'Consent' },
      'I understand that severely matted coats may need to be clipped short for comfort.',
      'Signature',
      'Date',
    ],
  },
  {
    file: 'boarding-checklist.pdf',
    title: 'Boarding checklist',
    intro: 'Please complete one checklist per pet and bring it on check-in day.',
    rows: [
      { section: 'Stay' },
      "Pet's name",
      'Check-in date and time',
      'Collection date and time',
      { section: 'Feeding' },
      'Food brand and amount',
      'Feeding times',
      { section: 'Medication' },
      'Medicine, dose and times',
      { section: 'While you are away' },
      'Emergency contact (name and phone)',
      { check: ['Daily photo by text', 'Grooming on collection day', 'Extra playtime'] },
      'Signature',
      'Date',
    ],
  },
];

/* --- Minimal PDF writer (A4/Letter-agnostic US Letter, Helvetica) --------- */

const W = 612;
const H = 792;
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/·/g, '-').replace(/—/g, '-').replace(/&/g, '&');

function pageContent(form) {
  const ops = [];
  const text = (x, y, size, font, s, rgb = '0.11 0.10 0.23') => ops.push(`${rgb} rg BT /${font} ${size} Tf ${x} ${y} Td (${esc(s)}) Tj ET`);
  // Header band
  ops.push('1 0.36 0.23 rg 0 712 612 80 re f');
  ops.push('0.11 0.10 0.23 RG 3 w 0 712 m 612 712 l S');
  text(48, 752, 22, 'F2', form.title);
  text(48, 728, 10, 'F1', practice);
  let y = 680;
  text(48, y, 11, 'F1', form.intro, '0.24 0.23 0.36');
  y -= 34;
  for (const row of form.rows) {
    if (typeof row === 'object' && row.section) {
      y -= 8;
      ops.push(`1 0.79 0.2 rg 48 ${y - 4} 6 14 re f`);
      text(60, y, 13, 'F2', row.section);
      y -= 26;
    } else if (typeof row === 'object' && row.check) {
      let x = 48;
      for (const label of row.check) {
        ops.push(`0.11 0.10 0.23 RG 1.5 w ${x} ${y - 2} 11 11 re S`);
        text(x + 17, y, 10, 'F1', label);
        x += 30 + label.length * 5.2;
      }
      y -= 26;
    } else if (row.length > 40) {
      text(48, y, 10, 'F1', row, '0.24 0.23 0.36');
      y -= 24;
    } else {
      text(48, y, 9, 'F2', row.toUpperCase(), '0.35 0.34 0.46');
      ops.push(`0.11 0.10 0.23 RG 1 w 48 ${y - 16} m 564 ${y - 16} l S`);
      y -= 33;
    }
  }
  ops.push('0.11 0.10 0.23 RG 1 w 48 52 m 564 52 l S');
  text(48, 36, 8, 'F1', `${contact}   ·   Sample form - replace before use.`, '0.35 0.34 0.46');
  return ops.join('\n');
}

function buildPdf(form) {
  const content = pageContent(form);
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    `<< /Length ${Buffer.byteLength(content, 'latin1')} >>\nstream\n${content}\nendstream`,
    `<< /Title (${esc(`${form.title} - ${practice}`)}) /Producer (Fetch template) >>`,
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [];
  objects.forEach((obj, i) => {
    offsets.push(Buffer.byteLength(pdf, 'latin1'));
    pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
  });
  const xref = Buffer.byteLength(pdf, 'latin1');
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  pdf += offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('');
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info ${objects.length} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(pdf, 'latin1');
}

await mkdir(outDir, { recursive: true });
for (const form of forms) {
  const buffer = buildPdf(form);
  await writeFile(path.join(outDir, form.file), buffer);
  console.log(`public/forms/${form.file}  ${(buffer.length / 1024).toFixed(1)} KB`);
}
