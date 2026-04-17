import { eq } from "drizzle-orm";
import { db } from "../db/database";
import { cidade, uf, type NewCidade, type Cidade } from "../db/schema";
import { randomUUID } from "crypto";

export type CidadeComUf = Cidade & { siglaUf: string; nomeUf: string };

export async function listarCidades(): Promise<CidadeComUf[]> {
  const rows = await db
    .select({
      id: cidade.id,
      nome: cidade.nome,
      uf_id: cidade.uf_id,
      siglaUf: uf.sigla,
      nomeUf: uf.nome,
    })
    .from(cidade)
    .innerJoin(uf, eq(cidade.uf_id, uf.id))
    .orderBy(uf.sigla, cidade.nome)
    .all();
  return rows;
}

export async function buscarCidadePorId(
  id: string
): Promise<CidadeComUf | undefined> {
  return db
    .select({
      id: cidade.id,
      nome: cidade.nome,
      uf_id: cidade.uf_id,
      siglaUf: uf.sigla,
      nomeUf: uf.nome,
    })
    .from(cidade)
    .innerJoin(uf, eq(cidade.uf_id, uf.id))
    .where(eq(cidade.id, id))
    .get();
}

export async function criarCidade(
  nome: string,
  uf_id: string
): Promise<Cidade> {
  const novaCidade: NewCidade = {
    id: randomUUID(),
    nome: nome.trim(),
    uf_id,
  };
  await db.insert(cidade).values(novaCidade);
  return novaCidade as Cidade;
}

export async function atualizarCidade(
  id: string,
  nome: string,
  uf_id: string
): Promise<void> {
  await db
    .update(cidade)
    .set({ nome: nome.trim(), uf_id })
    .where(eq(cidade.id, id));
}

export async function deletarCidade(id: string): Promise<void> {
  await db.delete(cidade).where(eq(cidade.id, id));
}
