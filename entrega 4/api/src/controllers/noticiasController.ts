import { eq, sql } from "drizzle-orm";
import { Request, Response } from "express";
import { db } from "../db";
import { noticias } from "../db/schema";

// GET /noticias
export async function listarNoticias(req: Request, res: Response) {
  try {
    const { categoria, page = "1", limit = "10" } = req.query;

    const pageNum = Math.max(1, parseInt(page as string));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit as string)));
    const offset = (pageNum - 1) * limitNum;

    let query = db.select().from(noticias);

    const lista = categoria
      ? await db
          .select()
          .from(noticias)
          .where(eq(noticias.categoria, categoria as string))
          .limit(limitNum)
          .offset(offset)
          .orderBy(noticias.publicadoEm)
      : await db
          .select()
          .from(noticias)
          .limit(limitNum)
          .offset(offset)
          .orderBy(noticias.publicadoEm);

    const [{ total }] = await db
      .select({ total: sql<number>`count(*)` })
      .from(noticias);

    return res.json({
      data: lista,
      meta: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    return res.status(500).json({ error: "Erro ao listar notícias" });
  }
}

// GET /noticias/:id
export async function buscarNoticia(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const noticia = await db
      .select()
      .from(noticias)
      .where(eq(noticias.id, parseInt(id)))
      .get();

    if (!noticia) {
      return res.status(404).json({ error: "Notícia não encontrada" });
    }

    return res.json({ data: noticia });
  } catch (error) {
    return res.status(500).json({ error: "Erro ao buscar notícia" });
  }
}

// POST /noticias
export async function criarNoticia(req: Request, res: Response) {
  try {
    const { titulo, conteudo, autor, categoria } = req.body;

    if (!titulo || !conteudo || !autor) {
      return res.status(400).json({
        error: "Campos obrigatórios: titulo, conteudo, autor",
      });
    }

    const [nova] = await db
      .insert(noticias)
      .values({ titulo, conteudo, autor, categoria: categoria ?? "geral" })
      .returning();

    return res.status(201).json({ data: nova });
  } catch (error) {
    return res.status(500).json({ error: "Erro ao criar notícia" });
  }
}

// PUT /noticias/:id
export async function atualizarNoticia(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { titulo, conteudo, autor, categoria } = req.body;

    const existente = await db
      .select()
      .from(noticias)
      .where(eq(noticias.id, parseInt(id)))
      .get();

    if (!existente) {
      return res.status(404).json({ error: "Notícia não encontrada" });
    }

    const [atualizada] = await db
      .update(noticias)
      .set({
        titulo: titulo ?? existente.titulo,
        conteudo: conteudo ?? existente.conteudo,
        autor: autor ?? existente.autor,
        categoria: categoria ?? existente.categoria,
        atualizadoEm: new Date().toISOString(),
      })
      .where(eq(noticias.id, parseInt(id)))
      .returning();

    return res.json({ data: atualizada });
  } catch (error) {
    return res.status(500).json({ error: "Erro ao atualizar notícia" });
  }
}

// DELETE /noticias/:id
export async function deletarNoticia(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const existente = await db
      .select()
      .from(noticias)
      .where(eq(noticias.id, parseInt(id)))
      .get();

    if (!existente) {
      return res.status(404).json({ error: "Notícia não encontrada" });
    }

    await db.delete(noticias).where(eq(noticias.id, parseInt(id)));

    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ error: "Erro ao deletar notícia" });
  }
}
