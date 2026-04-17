import { eq } from "drizzle-orm";
import { db } from "../db/database";
import { uf, type NewUf, type Uf } from "../db/schema";
import { randomUUID } from "crypto";

export async function listarUfs(): Promise<Uf[]> {
  return db.select().from(uf).orderBy(uf.sigla).all();
}

export async function buscarUfPorId(id: string): Promise<Uf | undefined> {
  return db.select().from(uf).where(eq(uf.id, id)).get();
}

export async function buscarUfPorSigla(sigla: string): Promise<Uf | undefined> {
  return db
    .select()
    .from(uf)
    .where(eq(uf.sigla, sigla.toUpperCase()))
    .get();
}

export async function criarUf(nome: string, sigla: string): Promise<Uf> {
  const novaUf: NewUf = {
    id: randomUUID(),
    nome: nome.trim(),
    sigla: sigla.toUpperCase().trim(),
  };
  await db.insert(uf).values(novaUf);
  return novaUf as Uf;
}

export async function atualizarUf(
  id: string,
  nome: string,
  sigla: string
): Promise<void> {
  await db
    .update(uf)
    .set({ nome: nome.trim(), sigla: sigla.toUpperCase().trim() })
    .where(eq(uf.id, id));
}

export async function deletarUf(id: string): Promise<void> {
  await db.delete(uf).where(eq(uf.id, id));
}
