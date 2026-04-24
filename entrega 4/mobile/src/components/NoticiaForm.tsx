import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Noticia, NovaNoticia } from "../types/noticia";

const CATEGORIAS = ["geral", "tecnologia", "esporte", "politica", "cultura", "economia"];

interface Props {
  visivel: boolean;
  noticia?: Noticia | null;
  onSalvar: (dados: NovaNoticia) => void;
  onFechar: () => void;
}

export function NoticiaForm({ visivel, noticia, onSalvar, onFechar }: Props) {
  const [titulo, setTitulo] = useState("");
  const [conteudo, setConteudo] = useState("");
  const [autor, setAutor] = useState("");
  const [categoria, setCategoria] = useState("geral");

  useEffect(() => {
    if (noticia) {
      setTitulo(noticia.titulo);
      setConteudo(noticia.conteudo);
      setAutor(noticia.autor);
      setCategoria(noticia.categoria);
    } else {
      setTitulo("");
      setConteudo("");
      setAutor("");
      setCategoria("geral");
    }
  }, [noticia, visivel]);

  const handleSalvar = () => {
    if (!titulo.trim() || !conteudo.trim() || !autor.trim()) return;
    onSalvar({ titulo: titulo.trim(), conteudo: conteudo.trim(), autor: autor.trim(), categoria });
  };

  return (
    <Modal visible={visivel} animationType="slide" presentationStyle="pageSheet">
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={onFechar}>
            <Text style={styles.cancelar}>Cancelar</Text>
          </TouchableOpacity>
          <Text style={styles.titulo}>{noticia ? "Editar" : "Nova Notícia"}</Text>
          <TouchableOpacity onPress={handleSalvar}>
            <Text style={styles.salvar}>Salvar</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.form} keyboardShouldPersistTaps="handled">
          <Text style={styles.label}>Título *</Text>
          <TextInput
            style={styles.input}
            value={titulo}
            onChangeText={setTitulo}
            placeholder="Digite o título da notícia"
            placeholderTextColor="#9CA3AF"
            multiline
          />

          <Text style={styles.label}>Conteúdo *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={conteudo}
            onChangeText={setConteudo}
            placeholder="Digite o conteúdo..."
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />

          <Text style={styles.label}>Autor *</Text>
          <TextInput
            style={styles.input}
            value={autor}
            onChangeText={setAutor}
            placeholder="Nome do autor"
            placeholderTextColor="#9CA3AF"
          />

          <Text style={styles.label}>Categoria</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoriasRow}
          >
            {CATEGORIAS.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoriaBtn,
                  categoria === cat && styles.categoriaBtnAtivo,
                ]}
                onPress={() => setCategoria(cat)}
              >
                <Text
                  style={[
                    styles.categoriaLabel,
                    categoria === cat && styles.categoriaLabelAtiva,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    paddingTop: 20,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  cancelar: { color: "#6B7280", fontSize: 16 },
  titulo: { fontSize: 17, fontWeight: "700", color: "#111827" },
  salvar: { color: "#3B82F6", fontSize: 16, fontWeight: "700" },
  form: { flex: 1, padding: 16 },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 6,
    marginTop: 16,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#111827",
  },
  textArea: { minHeight: 120, paddingTop: 12 },
  categoriasRow: { marginTop: 4 },
  categoriaBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    marginRight: 8,
    backgroundColor: "#fff",
  },
  categoriaBtnAtivo: {
    backgroundColor: "#3B82F6",
    borderColor: "#3B82F6",
  },
  categoriaLabel: { fontSize: 13, color: "#6B7280", fontWeight: "500" },
  categoriaLabelAtiva: { color: "#fff", fontWeight: "700" },
});
