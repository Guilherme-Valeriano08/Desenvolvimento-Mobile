import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';
import { NOTICIAS_MOCK } from '@/constants/mockData';
import { ScreenHeader, TagBadge, Card } from '@/components/shared';
import { useAuth } from '@/context/AuthContext';

export default function DetalheNoticiaScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const [comentario, setComentario] = useState('');
  const [comentariosLocais, setComentariosLocais] = useState<{ texto: string; autor: string; data: string }[]>([]);

  const noticia = NOTICIAS_MOCK.find(n => n.id === id);

  if (!noticia) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
        <ScreenHeader title="Notícia" onBack={() => router.back()} />
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: Colors.textMuted }}>Notícia não encontrada.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const podecomentar = user && (user.role === 'leitor' || user.role === 'autor' || user.role === 'editor' || user.role === 'superadmin');

  const handleComentar = () => {
    if (!user) { Alert.alert('Login necessário', 'Faça login para comentar.'); return; }
    if (!comentario.trim()) return;
    setComentariosLocais(prev => [...prev, { texto: comentario, autor: user.name, data: 'agora' }]);
    setComentario('');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScreenHeader title="Detalhe da Notícia" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={{ padding: Spacing.md, paddingBottom: 40 }}>

        {/* Cabeçalho da notícia */}
        <TagBadge label={noticia.tag} />
        <Text style={styles.titulo}>{noticia.titulo}</Text>

        <View style={styles.meta}>
          <View style={styles.metaItem}>
            <Ionicons name="person-outline" size={14} color={Colors.textDim} />
            <Text style={styles.metaText}>{noticia.autor}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="location-outline" size={14} color={Colors.textDim} />
            <Text style={styles.metaText}>{noticia.cidade} - {noticia.uf}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="calendar-outline" size={14} color={Colors.textDim} />
            <Text style={styles.metaText}>{noticia.data}</Text>
          </View>
        </View>

        {/* Imagem placeholder */}
        <View style={styles.imagePlaceholder}>
          <Ionicons name="image-outline" size={40} color={Colors.textDim} />
          <Text style={styles.imagePlaceholderText}>Imagem da notícia</Text>
        </View>

        {/* Resumo */}
        <Text style={styles.resumo}>{noticia.resumo}</Text>

        {/* Conteúdo */}
        <Text style={styles.conteudo}>{noticia.conteudo}</Text>

        {/* Comentários */}
        <View style={styles.comentariosSection}>
          <Text style={styles.comentariosTitle}>
            <Ionicons name="chatbubbles-outline" size={18} color={Colors.text} />
            {'  '}Comentários ({noticia.comentarios.length + comentariosLocais.length})
          </Text>

          {[...noticia.comentarios, ...comentariosLocais].map((c, i) => (
            <Card key={i} style={{ marginBottom: 8 }}>
              <View style={styles.comentarioHeader}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{c.autor[0]}</Text>
                </View>
                <View>
                  <Text style={styles.comentarioAutor}>{c.autor}</Text>
                  <Text style={styles.comentarioData}>{c.data}</Text>
                </View>
              </View>
              <Text style={styles.comentarioTexto}>{c.texto}</Text>
            </Card>
          ))}

          {noticia.comentarios.length === 0 && comentariosLocais.length === 0 && (
            <Text style={styles.semComentarios}>Seja o primeiro a comentar!</Text>
          )}

          {/* Input de comentário */}
          {podecomentar ? (
            <View style={styles.inputComentario}>
              <TextInput
                style={styles.comentarioInput}
                placeholder="Escreva um comentário..."
                placeholderTextColor={Colors.textDim}
                value={comentario}
                onChangeText={setComentario}
                multiline
              />
              <TouchableOpacity style={styles.enviarBtn} onPress={handleComentar}>
                <Ionicons name="send" size={18} color={Colors.bg} />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.loginComentario} onPress={() => router.push('/login')}>
              <Ionicons name="lock-closed-outline" size={16} color={Colors.textMuted} />
              <Text style={styles.loginComentarioText}>Faça login para comentar</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  titulo: { color: Colors.text, fontSize: FontSize.xxl, fontWeight: '800', marginTop: Spacing.sm, marginBottom: Spacing.md, lineHeight: 32 },
  meta: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: Spacing.md },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { color: Colors.textDim, fontSize: FontSize.xs },
  imagePlaceholder: { height: 180, backgroundColor: Colors.bgElevated, borderRadius: Radius.lg, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.md, gap: 8, borderWidth: 1, borderColor: Colors.border },
  imagePlaceholderText: { color: Colors.textDim, fontSize: FontSize.sm },
  resumo: { color: Colors.textMuted, fontSize: FontSize.md, fontStyle: 'italic', lineHeight: 24, marginBottom: Spacing.md, paddingLeft: 12, borderLeftWidth: 3, borderLeftColor: Colors.accent },
  conteudo: { color: Colors.text, fontSize: FontSize.md, lineHeight: 26, marginBottom: Spacing.xl },
  comentariosSection: { borderTopWidth: 1, borderTopColor: Colors.border, paddingTop: Spacing.lg },
  comentariosTitle: { color: Colors.text, fontSize: FontSize.lg, fontWeight: '700', marginBottom: Spacing.md },
  comentarioHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  avatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.accent + '33', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: Colors.accent, fontWeight: '700', fontSize: FontSize.sm },
  comentarioAutor: { color: Colors.text, fontSize: FontSize.sm, fontWeight: '600' },
  comentarioData: { color: Colors.textDim, fontSize: FontSize.xs },
  comentarioTexto: { color: Colors.textMuted, fontSize: FontSize.sm, lineHeight: 20 },
  semComentarios: { color: Colors.textDim, fontSize: FontSize.sm, textAlign: 'center', marginVertical: Spacing.md },
  inputComentario: { flexDirection: 'row', gap: 8, marginTop: Spacing.md, alignItems: 'flex-end' },
  comentarioInput: { flex: 1, backgroundColor: Colors.bgElevated, borderRadius: Radius.md, padding: Spacing.md, color: Colors.text, fontSize: FontSize.sm, borderWidth: 1, borderColor: Colors.border, maxHeight: 100 },
  enviarBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.accent, alignItems: 'center', justifyContent: 'center' },
  loginComentario: { flexDirection: 'row', alignItems: 'center', gap: 8, justifyContent: 'center', padding: Spacing.md, backgroundColor: Colors.bgCard, borderRadius: Radius.md, marginTop: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  loginComentarioText: { color: Colors.textMuted, fontSize: FontSize.sm },
});
