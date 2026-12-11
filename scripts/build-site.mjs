import { rm } from 'node:fs/promises';
import { build } from 'astro';

await build({});
await rm(new URL('../dist/admin/', import.meta.url), { recursive: true, force: true });
