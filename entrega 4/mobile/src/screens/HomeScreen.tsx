import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { NoticiaCard } from "../components/NoticiaCard";
import { NoticiaForm } from "../components/NoticiaForm";
import { noticiasService } from "../services/api";
import { Noticia, NovaNoticia } from "../types/noticia";

export default function HomeScreen() {
  const [noticias, setNoticias] = useState<Noticia[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [formVisivel, setFormVisivel] = useState(false);
  const [noticiaEditando, setNoticiaEditando] = useState<Noticia | null>(null);
  const [page, setPage] = useState(1);
  const [temMais, setTemMais] = useState(true);
  const [carregandoMais, setCarregandoMais] = useState(false);

  const carregar = useCallback(async (pagina = 1, limpar = false) => {
    try {
      const resposta = await noticiasService.listar(pagina);
      setNoticias((prev) =>
        limpar ? resposta.data : [...prev, ...resposta.data]
      );
      setTemMais(pagina < resposta.meta.totalPages);
      setPage(pagina);
    } catch (err: any) {
      Alert.alert("Erro", err.message ?? "Não foi possível carregar as notícias");
    }
  }, []);

  useEffect(() => {
    carregar(1, true).finally(() => setCarregando(false));
  }, [carregar]);

  const onAtualizar = async () => {
    setAtualizando(true);
    await carregar(1, true);
    setAtualizando(false);
  };

  const carregarMais = async () => {
    if (!temMais || carregandoMais) return;
    setCarregandoMais(true);
    await carregar(page + 1);
    setCarregandoMais(false);
  };

  const handleSalvar = async (dados: NovaNoticia) => {
    try {
      if (noticiaEditando) {
        const { data } = await noticiasService.atualizar(noticiaEditando.id, dados);
        setNoticias((prev) =>
          prev.map((n) => (n.id === data.id ? data : n))
        );
      } else {
        const { data } = await noticiasService.criar(dados);
        setNoticias((prev) => [data, ...prev]);
      }
      setFormVisivel(false);
      setNoticiaEditando(null);
    } catch (err: any) {
      Alert.alert("Erro", err.message ?? "Não foi possível salvar");
    }
  };

  const handleDeletar = (id: number) => {
    Alert.alert(
      "Confirmar exclusão",
      "Tem certeza que deseja excluir esta notícia?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              await noticiasService.deletar(id);
              setNoticias((prev) => prev.filter((n) => n.id !== id));
            } catch (err: any) {
              Alert.alert("Erro", err.message ?? "Não foi possível excluir");
            }
          },
        },
      ]
    );
  };

  const handleEditar = (noticia: Noticia) => {
    setNoticiaEditando(noticia);
    setFormVisivel(true);
  };

  const handleNova = () => {
    setNoticiaEditando(null);
    setFormVisivel(true);
  };

  if (carregando) {
    return (
      <SafeAreaView style={styles.centro}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.carregandoTxt}>Carregando notícias...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitulo}>📰 Notícias</Text>
          <Text style={styles.headerSub}>{noticias.length} publicações</Text>
        </View>
        <TouchableOpacity style={styles.btnNova} onPress={handleNova}>
          <Text style={styles.btnNovaTxt}>+ Nova</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={noticias}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <NoticiaCard
            noticia={item}
            onPress={handleEditar}
            onDelete={handleDeletar}
          />
        )}
        contentContainerStyle={styles.lista}
        refreshControl={
          <RefreshControl
            refreshing={atualizando}
            onRefresh={onAtualizar}
            tintColor="#3B82F6"
          />
        }
        onEndReached={carregarMais}
        onEndReachedThreshold={0.4}
        ListFooterComponent={
          carregandoMais ? (
            <ActivityIndicator
              style={{ marginVertical: 16 }}
              color="#3B82F6"
            />
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.vazio}>
            <Text style={styles.vazioIcon}>📭</Text>
            <Text style={styles.vazioTxt}>Nenhuma notícia ainda</Text>
            <Text style={styles.vazioSub}>Toque em "+ Nova" para começar</Text>
          </View>
        }
      />

      <NoticiaForm
        visivel={formVisivel}
        noticia={noticiaEditando}
        onSalvar={handleSalvar}
        onFechar={() => {
          setFormVisivel(false);
          setNoticiaEditando(null);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F3F4F6" },
  centro: { flex: 1, justifyContent: "center", alignItems: "center", gap: 12 },
  carregandoTxt: { color: "#6B7280", fontSize: 14 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  headerTitulo: { fontSize: 22, fontWeight: "800", color: "#111827" },
  headerSub: { fontSize: 12, color: "#9CA3AF", marginTop: 2 },
  btnNova: {
    backgroundColor: "#3B82F6",
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 10,
  },
  btnNovaTxt: { color: "#fff", fontWeight: "700", fontSize: 14 },
  lista: { paddingTop: 12, paddingBottom: 32 },
  vazio: { alignItems: "center", marginTop: 80, gap: 8 },
  vazioIcon: { fontSize: 48 },
  vazioTxt: { fontSize: 18, fontWeight: "700", color: "#374151" },
  vazioSub: { fontSize: 14, color: "#9CA3AF" },
});
