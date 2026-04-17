import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

const client = createClient({
  url: "file:./regioes.db",
});

export const db = drizzle(client, { schema });

export async function initDb(): Promise<void> {
  await client.execute(`
    CREATE TABLE IF NOT EXISTS uf (
      id   TEXT PRIMARY KEY,
      nome TEXT NOT NULL,
      sigla TEXT NOT NULL UNIQUE
    )
  `);

  await client.execute(`
    CREATE TABLE IF NOT EXISTS cidade (
      id     TEXT PRIMARY KEY,
      nome   TEXT NOT NULL,
      uf_id  TEXT NOT NULL,
      FOREIGN KEY (uf_id) REFERENCES uf(id)
    )
  `);

  await client.execute(`
    CREATE TABLE IF NOT EXISTS regiao (
      id         TEXT PRIMARY KEY,
      nome       TEXT NOT NULL,
      cidade_id  TEXT NOT NULL,
      FOREIGN KEY (cidade_id) REFERENCES cidade(id)
    )
  `);
}
