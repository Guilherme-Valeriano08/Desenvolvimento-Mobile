import axios from "axios";
import {
  ListaNoticiasResponse,
  NoticiaResponse,
  NovaNoticia,
} from "../types/noticia";

// Troque pelo IP da sua máquina ao testar em dispositivo físico
// Ex: 'http://192.168.1.100:3000'
const BASE_URL = "http://localhost:3000";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para logs de erro
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const msg = error.response?.data?.error ?? error.message;
    console.error("[API Error]", msg);
    return Promise.reject(new Error(msg));
  }
);

export const noticiasService = {
  listar: async (page = 1, limit = 10): Promise<ListaNoticiasResponse> => {
    const { data } = await api.get<ListaNoticiasResponse>("/noticias", {
      params: { page, limit },
    });
    return data;
  },

  buscar: async (id: number): Promise<NoticiaResponse> => {
    const { data } = await api.get<NoticiaResponse>(`/noticias/${id}`);
    return data;
  },

  criar: async (noticia: NovaNoticia): Promise<NoticiaResponse> => {
    const { data } = await api.post<NoticiaResponse>("/noticias", noticia);
    return data;
  },

  atualizar: async (
    id: number,
    noticia: Partial<NovaNoticia>
  ): Promise<NoticiaResponse> => {
    const { data } = await api.put<NoticiaResponse>(
      `/noticias/${id}`,
      noticia
    );
    return data;
  },

  deletar: async (id: number): Promise<void> => {
    await api.delete(`/noticias/${id}`);
  },
};
