import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";

const sqlite = new Database("./noticias.db");
const db = drizzle(sqlite);

migrate(db, { migrationsFolder: "./src/db/migrations" });

console.log("✅ Migrations executadas com sucesso!");
sqlite.close();
