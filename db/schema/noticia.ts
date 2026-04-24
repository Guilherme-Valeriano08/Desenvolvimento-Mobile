import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const noticias = sqliteTable('noticia', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  titulo: text('titulo').notNull(),
  conteudo: text('conteudo').notNull(),
  autor: text('autor').notNull(),
  dataCriacao: text('data_criacao').notNull(),
});

export type Noticia = typeof noticias.$inferSelect;
export type NovaNoticia = typeof noticias.$inferInsert;
