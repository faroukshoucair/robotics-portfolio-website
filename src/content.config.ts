import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  // One folder per project. Folders starting with _ are ignored.
  loader: glob({ pattern: '[^_]*/index.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      order: z.number().default(100), // lowest number comes first
      draft: z.boolean().default(false), // true hides it from the published site
      cover: image(),
      coverAlt: z.string(),

      // Optional media
      youtube: z.string().optional(), // the ID after watch?v=
      clip: z.string().optional(), // a short MP4 in public/, e.g. clips/arm.mp4
      model: z.string().optional(), // a GLB in public/, e.g. models/arm.glb
      modelNote: z.string().optional(), // shown under the 3D model

      // Optional facts
      year: z.coerce.string().optional(),
      role: z.string().optional(),
      team: z.string().optional(),
      status: z.string().optional(),
      tools: z.array(z.string()).default([]),
      results: z.array(z.object({ label: z.string(), value: z.coerce.string() })).default([]),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    }),
});

export const collections = { projects };
