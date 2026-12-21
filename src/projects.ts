import { getCollection } from 'astro:content';

// Drafts show while you preview the site, but are left out when it is published.
export const getProjects = async () =>
  (await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft)).sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
