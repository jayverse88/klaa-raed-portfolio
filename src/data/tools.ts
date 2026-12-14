/** Technologies listed on the About page, by group. Names are the same in every language; group titles live in the dictionaries. */
export const tools = {
  design: ['Figma', 'HTML', 'CSS', 'Tailwind CSS', 'GSAP'],
  development: ['JavaScript', 'TypeScript', 'Astro', 'React', 'PHP', 'Node.js', 'MySQL', 'MariaDB'],
  launch: ['Hostinger', 'Netlify', 'Cloudflare', 'GitHub'],
  automation: ['Google Apps Script', 'Google Sheets', 'WhatsApp Business', 'n8n', 'Make'],
} as const;

export type ToolGroup = keyof typeof tools;
