import { getCollection } from 'astro:content';

export const getProjects = async () =>
  (await getCollection('projects', ({ data }) => data.published || import.meta.env.DEV)).sort((a, b) => a.data.part - b.data.part);
