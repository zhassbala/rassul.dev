import { defineConfig } from 'tinacms';

export default defineConfig({
  branch: process.env.TINA_BRANCH || 'main',
  clientId: process.env.TINA_CLIENT_ID || '',
  token: process.env.TINA_TOKEN || '',
  build: {
    publicFolder: 'public',
    outputFolder: 'admin',
  },
  client: { skip: true },
  schema: {
    collections: [
      {
        name: 'post',
        label: 'Posts',
        path: 'src/content/blog',
        format: 'md',
        defaultItem: () => ({ draft: true }),
        ui: {
          filename: {
            readonly: false,
            slugify: (values) =>
              (values?.title ?? '').normalize('NFKC').toLowerCase()
                .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, ''),
          },
        },
        fields: [
          { name: 'title', label: 'Title', type: 'string', isTitle: true, required: true },
          { name: 'description', label: 'Description', type: 'string', required: true },
          { name: 'date', label: 'Date (YYYY-MM-DD)', type: 'string', description: 'A date is required to publish.' },
          { name: 'order', label: 'Same-day order', type: 'number', description: 'Optional. Lower numbers appear first among posts with the same date.' },
          { name: 'tags', label: 'Tags', type: 'string', list: true, description: 'Use lowercase letters, numbers, and hyphens, such as frontend or typescript.' },
          { name: 'draft', label: 'Draft', type: 'boolean' },
          { name: 'body', label: 'Body', type: 'rich-text', isBody: true, parser: { type: 'markdown' } },
        ],
      },
      {
        name: 'project',
        label: 'Projects',
        path: 'src/content/projects',
        format: 'md',
        defaultItem: () => ({ technologies: [], featured: false, order: 100 }),
        fields: [
          { name: 'title', label: 'Title', type: 'string', isTitle: true, required: true },
          { name: 'description', label: 'Description', type: 'string', required: true },
          { name: 'summary', label: 'Homepage summary', type: 'string' },
          { name: 'status', label: 'Status', type: 'string' },
          { name: 'technologies', label: 'Technologies', type: 'string', list: true },
          { name: 'article', label: 'Article slug', type: 'string' },
          { name: 'repository', label: 'Repository', type: 'string' },
          { name: 'website', label: 'Website', type: 'string' },
          { name: 'featured', label: 'Featured on the homepage', type: 'boolean' },
          { name: 'order', label: 'Order', type: 'number', required: true },
        ],
      },
    ],
  },
});
