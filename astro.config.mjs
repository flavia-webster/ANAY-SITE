// @ts-check
import { defineConfig } from 'astro/config';

// [a confirmar] domínio definitivo da Anay. Usado no canonical e nos dados estruturados.
export default defineConfig({
  site: 'https://www.anay.com.br',
  build: { inlineStylesheets: 'always' },
  compressHTML: true,
});
