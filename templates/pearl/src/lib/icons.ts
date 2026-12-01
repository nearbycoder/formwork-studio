/**
 * Icon set — stroke-based, drawn on a 24×24 grid.
 * Add your own by appending an entry: the key becomes a valid `icon` value for
 * treatments (see src/content.config.ts) and for <Icon name="…" />.
 */
const tooth =
  '<path d="M7.6 3.5c-2.3 0-4.1 1.9-4.1 4.5 0 2.1.9 3.6 1.5 5.4.7 2 .8 4 1.3 6 .3 1 .9 1.6 1.7 1.6 1 0 1.4-.9 1.6-2l.6-3.2c.2-.9.9-1.4 1.8-1.4s1.6.5 1.8 1.4l.6 3.2c.2 1.1.6 2 1.6 2 .8 0 1.4-.6 1.7-1.6.5-2 .6-4 1.3-6 .6-1.8 1.5-3.3 1.5-5.4 0-2.6-1.8-4.5-4.1-4.5-1.6 0-2.8.9-4.4.9S9.2 3.5 7.6 3.5Z"/>';

export const icons = {
  // Interface
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  'arrow-up-right': '<path d="M7 17 17 7M8 7h9v9"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
  phone:
    '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7.5 8 5.5 8-5.5"/>',
  pin: '<path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>',
  menu: '<path d="M4 8.5h16M4 15.5h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  check: '<path d="m5 12 4.5 4.5L19 7"/>',
  'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
  star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9Z"/>',
  card: '<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M3 10h18M7 14.5h4"/>',
  wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H17v3"/><rect x="4" y="8" width="16" height="11" rx="2.5"/><path d="M16 13.5h.01"/>',
  users:
    '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .7 3.2 2.4 3.5 5.2"/>',
  access:
    '<circle cx="12" cy="4.6" r="1.8"/><path d="M5 8.5c2.3.8 4.6 1.2 7 1.2s4.7-.4 7-1.2M12 9.7V14m0 0-3 6.5M12 14l3 6.5"/>',
  parking: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M10 17V7.5h3a2.75 2.75 0 0 1 0 5.5h-3"/>',
  transit:
    '<rect x="5" y="3.5" width="14" height="14" rx="3.5"/><path d="M5 10.5h14M8.5 21l1.5-3.5M15.5 21 14 17.5M8.8 14h.01M15.2 14h.01"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.4 3.8 5.4 3.8 9s-1.3 6.6-3.8 9c-2.5-2.4-3.8-5.4-3.8-9S9.5 5.4 12 3Z"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z"/>',
  chat: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H9l-5 4Z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/>',
  alert: '<path d="M12 4 2.8 19.5h18.4Z"/><path d="M12 10v4.5M12 17.3v.1"/>',
  file: '<path d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8Z"/><path d="M14 3.5V8h4.5M9 13h6M9 16.5h4"/>',
  rss: '<path d="M5 5a14 14 0 0 1 14 14M5 11a8 8 0 0 1 8 8"/><circle cx="6" cy="18" r="1.2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  leaf: '<path d="M5 19c0-8 5-13 14-14-.5 9-6 14-14 14Z"/><path d="m5 19 7-7"/>',
  headphones:
    '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4" height="6" rx="1.5"/><rect x="16.5" y="14" width="4" height="6" rx="1.5"/>',
  tv: '<rect x="3" y="5" width="18" height="12" rx="2.5"/><path d="M8 21h8M12 17v4"/>',
  cloud: '<path d="M7 18a4 4 0 0 1-.6-8 5.5 5.5 0 0 1 10.6-1.5A4.5 4.5 0 0 1 17.5 18Z"/>',
  scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M8 12h8"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14a4.2 4.2 0 0 0 7 0M9 9.5v.6M15 9.5v.6"/>',

  // Treatments
  tooth,
  crown: `${tooth}<path d="M4.7 9.8c2.3.8 4.7 1.2 7.3 1.2s5-.4 7.3-1.2"/>`,
  filling: `${tooth}<circle cx="12" cy="9" r="1.7"/>`,
  root: `${tooth}<path d="M10.2 12.8v4.6M13.8 12.8v4.6"/>`,
  sparkle:
    '<path d="M11 3.5c.6 4.4 1.9 5.7 6.3 6.3-4.4.6-5.7 1.9-6.3 6.3-.6-4.4-1.9-5.7-6.3-6.3 4.4-.6 5.7-1.9 6.3-6.3Z"/><path d="M18.5 14.5c.3 1.9.9 2.5 2.8 2.8-1.9.3-2.5.9-2.8 2.8-.3-1.9-.9-2.5-2.8-2.8 1.9-.3 2.5-.9 2.8-2.8Z"/>',
  veneer:
    '<path d="M6.5 4h11A1.5 1.5 0 0 1 19 5.5V11c0 5-3.1 9-7 9s-7-4-7-9V5.5A1.5 1.5 0 0 1 6.5 4Z"/><path d="M9 7.5c.3 3.6 1.3 6.2 3 7.8"/>',
  wand: '<path d="m4 20 10-10"/><path d="m15.5 3.5.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9Z"/><path d="m19.5 11.5.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5Z"/>',
  aligner:
    '<path d="M3.5 8.5c0 6.5 3.8 11 8.5 11s8.5-4.5 8.5-11"/><path d="M7.2 8.5c0 4.4 2.1 7.4 4.8 7.4s4.8-3 4.8-7.4"/><path d="M3.5 8.5h3.7M16.8 8.5h3.7"/>',
  braces:
    '<path d="M2.5 12h19"/><rect x="4" y="8.5" width="4.4" height="7" rx="1.4"/><rect x="9.8" y="8.5" width="4.4" height="7" rx="1.4"/><rect x="15.6" y="8.5" width="4.4" height="7" rx="1.4"/>',
  implant:
    '<path d="M7 4.6C7 3.7 7.7 3 8.6 3h6.8c.9 0 1.6.7 1.6 1.6V6a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3Z"/><path d="M10 9v2h4V9M8.8 13.2h6.4M9.4 16h5.2M10 18.8h4M11.2 21.3h1.6"/>',
  mirror: '<circle cx="8.5" cy="8.5" r="4.8"/><path d="m12 12 8 8"/>',
  shield: '<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6Z"/><path d="m9 12 2 2 4-4"/>',
  urgent: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v9M7.5 12h9"/>',
} as const;

export type IconName = keyof typeof icons;
export const iconNames = Object.keys(icons) as [IconName, ...IconName[]];
