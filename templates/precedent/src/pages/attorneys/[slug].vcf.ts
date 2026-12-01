/**
 * Downloadable vCard (contact card) for each attorney: /attorneys/<slug>.vcf
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../../site.config';
import { absoluteUrl } from '../../lib/url';

export const getStaticPaths = (async () => {
  const attorneys = await getCollection('attorneys');
  return attorneys.map((attorney) => ({ params: { slug: attorney.id }, props: { attorney } }));
}) satisfies GetStaticPaths;

const escape = (value: string) => value.replace(/([,;\\])/g, '\\$1');

export const GET: APIRoute = async ({ props, site: siteUrl }) => {
  const { attorney } = props as { attorney: CollectionEntry<'attorneys'> };
  const d = attorney.data;
  const parts = d.name.split(' ');
  const last = parts.pop() ?? '';
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escape(last)};${escape(parts.join(' '))};;;`,
    `FN:${escape(d.name)}`,
    `ORG:${escape(site.legalName)}`,
    `TITLE:${escape(d.role)}`,
    `EMAIL;TYPE=INTERNET,WORK:${d.email}`,
    ...(d.phone ? [`TEL;TYPE=WORK,VOICE:${d.phone}`] : []),
    `URL:${absoluteUrl(`/attorneys/${attorney.id}/`, siteUrl)}`,
    'END:VCARD',
  ];
  return new Response(lines.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/vcard; charset=utf-8' },
  });
};
