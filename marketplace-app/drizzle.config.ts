import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './db/schema/noticia.ts',
  out: './assets/migrations',
  dialect: 'sqlite',
  driver: 'expo',
});
