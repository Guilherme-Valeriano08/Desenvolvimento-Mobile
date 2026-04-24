import cors from "cors";
import express from "express";
import { db } from "./db";
import { noticias } from "./db/schema";
import noticiasRouter from "./routes/noticias";

const app = express();
const PORT = process.env.PORT ?? 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Cria tabela se não existir (migration inline para simplicidade)
db.run(`
  CREATE TABLE IF NOT EXISTS noticias (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    conteudo TEXT NOT NULL,
    autor TEXT NOT NULL,
    categoria TEXT NOT NULL DEFAULT 'geral',
    publicado_em TEXT NOT NULL DEFAULT (datetime('now')),
    atualizado_em TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

// Rotas
app.use("/noticias", noticiasRouter);

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 404
app.use((_req, res) => {
  res.status(404).json({ error: "Rota não encontrada" });
});

app.listen(PORT, () => {
  console.log(`🚀 API rodando em http://localhost:${PORT}`);
  console.log(`📰 Endpoints disponíveis:`);
  console.log(`   GET    /noticias`);
  console.log(`   GET    /noticias/:id`);
  console.log(`   POST   /noticias`);
  console.log(`   PUT    /noticias/:id`);
  console.log(`   DELETE /noticias/:id`);
});
