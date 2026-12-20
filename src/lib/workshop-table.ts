import { fileURLToPath } from 'node:url';
import type { SatteriProcessorOptions } from '@astrojs/markdown-satteri';
import { workshops } from '../data/workshops';

// The workshop table on the Über uns page. Editorial content, not an ad:
// no mtm parameters, no Matomo content tracking. The facts come from
// src/data/workshops.ts only (golden rule: one source per thing).

type HastPluginEntry = NonNullable<SatteriProcessorOptions['hastPlugins']>[number];

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** The single source for the workshop table, used by the Markdown plugin and the page fallback. */
export function workshopTableHtml(): string {
  const cards = Object.values(workshops)
    .map((workshop) => {
      const learnings = workshop.learnings
        .map((item) => `<li><span aria-hidden="true">✓</span> ${escapeHtml(item)}</li>`)
        .join('');

      return [
        `<div class="workshop-table__card">`,
        `<p class="workshop-table__title"><a href="${escapeHtml(workshop.url)}">${escapeHtml(workshop.title)}</a></p>`,
        `<p class="workshop-table__trainer">Trainer: ${escapeHtml(workshop.trainer)}</p>`,
        `<ul class="workshop-table__list">${learnings}</ul>`,
        `</div>`,
      ].join('');
    })
    .join('');

  return [
    `<section class="workshop-table" data-workshop-table aria-label="NCA KI Workshops">`,
    cards,
    `</section>`,
  ].join('');
}

/** True when the Sätteri plugin already placed the table inside the body. */
export const hasInlineWorkshopTable = (html = '') => html.includes('data-workshop-table');

/** Sätteri hast plugin: replaces the <p data-workshops> marker in a prose page with the workshop table. */
export const workshopTablePlugin: HastPluginEntry = (factory) => {
  const path = factory.fileURL ? fileURLToPath(factory.fileURL).replaceAll('\\', '/') : '';
  const dir = '/content/prose-pages/';
  if (!path.includes(dir) || path.slice(path.indexOf(dir) + dir.length).includes('/')) {
    return null;
  }

  return {
    name: 'workshop-table',
    element: {
      filter: ['p'],
      visit(node, ctx) {
        if (!Object.hasOwn(node.properties ?? {}, 'data-workshops')) return;
        ctx.replaceNode(node, { type: 'raw', value: workshopTableHtml() });
      },
    },
  };
};
