import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Chaque fichier contient une clé par langue (structure i18n "single_file" de Sveltia CMS). */
const localized = <T extends z.ZodType>(schema: T) => z.object({ fr: schema, en: schema.optional() });

const event = z.object({
  date: z.coerce.date(),
  date_label: z.string(),
  title: z.string(),
  link: z.string().url().optional(),
  location: z.string().optional(),
  subtitle: z.string().optional(),
  description: z.string().optional(),
});

const member = z.object({
  order: z.number().default(99),
  photo: z.string(),
  name: z.string(),
  role: z.string(),
});

const home = z.object({
  nav: z.object({
    why: z.string(),
    concept: z.string(),
    programme: z.string(),
    signup: z.string(),
    team: z.string(),
    cta: z.string(),
  }),
  presentation: z.object({
    title: z.string(),
    questions: z.array(z.string()),
    button: z.string(),
  }),
  why: z.object({
    title: z.string(),
    bullets: z.array(z.object({ emoji: z.string().optional(), text: z.string() })),
    youtube_id: z.string().optional(),
    button: z.string(),
  }),
  concept: z.object({
    title: z.string(),
    subtitle: z.string(),
    intro: z.string(),
    principles_title: z.string(),
    principles: z.array(z.string()).length(4),
    toolbox_title: z.string(),
    toolbox: z.array(z.string()).length(4),
    button: z.string(),
  }),
  programme: z.object({ title: z.string(), button: z.string() }),
  signup: z.object({
    title: z.string(),
    prompt: z.string(),
    placeholder: z.string(),
    button: z.string(),
    wait_a_minute: z.string(),
    steps: z.array(z.string()),
    gratitude: z.string(),
    question: z.string(),
    back_to_form: z.string(),
    messages: z.object({
      success: z.string(),
      already_member: z.string(),
      invalid_email: z.string(),
      server_error: z.string(),
    }),
  }),
  team: z.object({ title: z.string() }),
  footer: z.object({ made_with: z.string() }),
});

export const collections = {
  events: defineCollection({
    loader: glob({ pattern: '*.yaml', base: './src/content/events' }),
    schema: localized(event),
  }),
  team: defineCollection({
    loader: glob({ pattern: '*.yaml', base: './src/content/team' }),
    schema: localized(member),
  }),
  pages: defineCollection({
    loader: glob({ pattern: '*.yaml', base: './src/content/pages' }),
    schema: localized(home),
  }),
  settings: defineCollection({
    loader: glob({ pattern: '*.yaml', base: './src/content/settings' }),
    schema: z.object({
      contact_email: z.string().email(),
      socials: z.array(z.object({ label: z.string(), icon: z.string(), url: z.string().url() })),
    }),
  }),
};
