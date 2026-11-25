import { getCollection, getEntry } from 'astro:content';

export type Lang = 'fr' | 'en';
export const LANGS: Lang[] = ['fr', 'en'];
export const homeUrl = (lang: Lang) => (lang === 'fr' ? '/' : '/en/');

export async function loadHome(lang: Lang) {
  const home = await getEntry('pages', 'home');
  const settings = await getEntry('settings', 'site');
  if (!home || !settings) throw new Error('Contenu manquant : pages/home.yaml ou settings/site.yaml');

  const events = (await getCollection('events'))
    .map((e) => ({ id: e.id, ...(e.data[lang] ?? e.data.fr) }))
    .sort((a, b) => b.date.getTime() - a.date.getTime());

  const team = (await getCollection('team'))
    .map((m) => ({ id: m.id, ...(m.data[lang] ?? m.data.fr) }))
    .sort((a, b) => a.order - b.order);

  return { t: home.data[lang] ?? home.data.fr, events, team, settings: settings.data };
}
