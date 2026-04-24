import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const noticias = sqliteTable("noticias", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  titulo: text("titulo").notNull(),
  conteudo: text("conteudo").notNull(),
  autor: text("autor").notNull(),
  categoria: text("categoria").notNull().default("geral"),
  publicadoEm: text("publicado_em")
    .notNull()
    .default(sql`(datetime('now'))`),
  atualizadoEm: text("atualizado_em")
    .notNull()
    .default(sql`(datetime('now'))`),
});

export type Noticia = typeof noticias.$inferSelect;
export type NovaNoticia = typeof noticias.$inferInsert;
