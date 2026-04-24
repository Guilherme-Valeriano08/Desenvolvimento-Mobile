export interface Noticia {
  id: number;
  titulo: string;
  conteudo: string;
  autor: string;
  categoria: string;
  publicadoEm: string;
  atualizadoEm: string;
}

export interface PaginaMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ListaNoticiasResponse {
  data: Noticia[];
  meta: PaginaMeta;
}

export interface NoticiaResponse {
  data: Noticia;
}

export interface NovaNoticia {
  titulo: string;
  conteudo: string;
  autor: string;
  categoria?: string;
}
