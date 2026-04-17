import { eq } from "drizzle-orm";
import { db } from "../db/database";
import { regiao, cidade, uf, type NewRegiao, type Regiao } from "../db/schema";
import { randomUUID } from "crypto";

export type RegiaoCompleta = Regiao & {
  nomeCidade: string;
  siglaUf: string;
};

export async function listarRegioes(): Promise<RegiaoCompleta[]> {
  const rows = await db
    .select({
      id: regiao.id,
      nome: regiao.nome,
      cidade_id: regiao.cidade_id,
      nomeCidade: cidade.nome,
      siglaUf: uf.sigla,
    })
    .from(regiao)
    .innerJoin(cidade, eq(regiao.cidade_id, cidade.id))
    .innerJoin(uf, eq(cidade.uf_id, uf.id))
    .orderBy(uf.sigla, cidade.nome, regiao.nome)
    .all();
  return rows;
}

export async function buscarRegiaoPorId(
  id: string
): Promise<RegiaoCompleta | undefined> {
  return db
    .select({
      id: regiao.id,
      nome: regiao.nome,
      cidade_id: regiao.cidade_id,
      nomeCidade: cidade.nome,
      siglaUf: uf.sigla,
    })
    .from(regiao)
    .innerJoin(cidade, eq(regiao.cidade_id, cidade.id))
    .innerJoin(uf, eq(cidade.uf_id, uf.id))
    .where(eq(regiao.id, id))
    .get();
}

export async function criarRegiao(
  nome: string,
  cidade_id: string
): Promise<Regiao> {
  const novaRegiao: NewRegiao = {
    id: randomUUID(),
    nome: nome.trim(),
    cidade_id,
  };
  await db.insert(regiao).values(novaRegiao);
  return novaRegiao as Regiao;
}

export async function atualizarRegiao(
  id: string,
  nome: string,
  cidade_id: string
): Promise<void> {
  await db
    .update(regiao)
    .set({ nome: nome.trim(), cidade_id })
    .where(eq(regiao.id, id));
}

export async function deletarRegiao(id: string): Promise<void> {
  await db.delete(regiao).where(eq(regiao.id, id));
}
