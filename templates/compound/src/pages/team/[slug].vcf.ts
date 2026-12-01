/**
 * Downloadable vCard (contact card) for each adviser: /team/<slug>.vcf
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, getEntries, type CollectionEntry } from 'astro:content';
import { site } from '../../site.config';
import { absoluteUrl } from '../../lib/url';

export const getStaticPaths = (async () => {
  const team = await getCollection('team');
  return team.map((person) => ({ params: { slug: person.id }, props: { person } }));
}) satisfies GetStaticPaths;

const escape = (value: string) => value.replace(/([,;\\])/g, '\\$1');

export const GET: APIRoute = async ({ props, site: siteUrl }) => {
  const { person } = props as { person: CollectionEntry<'team'> };
  const d = person.data;
  const designations = (await getEntries(d.designations)).map((x) => x.data.short);
  const parts = d.name.split(' ');
  const last = parts.pop() ?? '';
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escape(last)};${escape(parts.join(' '))};;;${escape(designations.join(', '))}`,
    `FN:${escape(d.name)}`,
    `ORG:${escape(site.legalName)}`,
    `TITLE:${escape(d.role)}`,
    `EMAIL;TYPE=INTERNET,WORK:${d.email}`,
    ...(d.phone ? [`TEL;TYPE=WORK,VOICE:${d.phone}`] : []),
    `URL:${absoluteUrl(`/team/${person.id}/`, siteUrl)}`,
    'END:VCARD',
  ];
  return new Response(lines.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/vcard; charset=utf-8' },
  });
};
