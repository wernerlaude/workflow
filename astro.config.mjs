import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://landhandel.workflow-digital.com',
  server: {
    port: 4321,
    host: true
  },
  build: {
    inlineStylesheets: 'auto'
  }
});