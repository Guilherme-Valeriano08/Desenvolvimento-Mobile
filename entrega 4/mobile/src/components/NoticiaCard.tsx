import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Noticia } from "../types/noticia";

interface Props {
  noticia: Noticia;
  onPress: (noticia: Noticia) => void;
  onDelete: (id: number) => void;
}

const CATEGORIA_CORES: Record<string, string> = {
  geral: "#6B7280",
  tecnologia: "#3B82F6",
  esporte: "#10B981",
  politica: "#EF4444",
  cultura: "#8B5CF6",
  economia: "#F59E0B",
};

export function NoticiaCard({ noticia, onPress, onDelete }: Props) {
  const cor = CATEGORIA_CORES[noticia.categoria] ?? CATEGORIA_CORES.geral;
  const data = new Date(noticia.publicadoEm).toLocaleDateString("pt-BR");

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(noticia)}
      activeOpacity={0.85}
    >
      <View style={[styles.categoriaTag, { backgroundColor: cor + "22" }]}>
        <Text style={[styles.categoriaTxt, { color: cor }]}>
          {noticia.categoria.toUpperCase()}
        </Text>
      </View>

      <Text style={styles.titulo} numberOfLines={2}>
        {noticia.titulo}
      </Text>

      <Text style={styles.conteudo} numberOfLines={3}>
        {noticia.conteudo}
      </Text>

      <View style={styles.rodape}>
        <Text style={styles.meta}>
          {noticia.autor} · {data}
        </Text>
        <TouchableOpacity
          onPress={() => onDelete(noticia.id)}
          style={styles.btnDeletar}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.btnDeletarTxt}>✕</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  categoriaTag: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 8,
  },
  categoriaTxt: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  titulo: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 6,
    lineHeight: 22,
  },
  conteudo: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
    marginBottom: 12,
  },
  rodape: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  meta: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  btnDeletar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FEE2E2",
    justifyContent: "center",
    alignItems: "center",
  },
  btnDeletarTxt: {
    color: "#EF4444",
    fontSize: 12,
    fontWeight: "700",
  },
});
