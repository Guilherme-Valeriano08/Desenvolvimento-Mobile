import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';
import { NOTICIAS_MOCK, TAGS_MOCK } from '@/constants/mockData';
import { ScreenHeader, NoticiaCard, TagBadge } from '@/components/shared';

const TAG_COLORS: Record<string, string> = {
  Cultura: Colors.purple,
  Mobilidade: Colors.blue,
  Tecnologia: Colors.accent,
  Agronegócio: Colors.green,
  Política: Colors.red,
  Saúde: '#47E8D4',
  Educação: '#E8A547',
  Esportes: '#E847A0',
};

export default function BuscaTagScreen() {
  const router = useRouter();
  const [tagSelecionada, setTagSelecionada] = useState<string | null>(null);

  const noticias = tagSelecionada
    ? NOTICIAS_MOCK.filter(n => n.tag === tagSelecionada && n.publicada)
    : [];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScreenHeader title="Busca por Tag" subtitle="Filtre por categoria de notícia" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={{ padding: Spacing.md, paddingBottom: 40 }}>
        <Text style={styles.label}>Escolha uma categoria:</Text>
        <View style={styles.tagsGrid}>
          {TAGS_MOCK.map(tag => {
            const cor = TAG_COLORS[tag] || Colors.accent;
            const ativo = tagSelecionada === tag;
            return (
              <TouchableOpacity
                key={tag}
                style={[styles.tagCard, { borderColor: cor + (ativo ? 'FF' : '44'), backgroundColor: ativo ? cor + '33' : Colors.bgCard }]}
                onPress={() => setTagSelecionada(tag === tagSelecionada ? null : tag)}
              >
                <Text style={[styles.tagCardText, { color: cor }]}>{tag}</Text>
                <Text style={styles.tagCount}>
                  {NOTICIAS_MOCK.filter(n => n.tag === tag && n.publicada).length} notícias
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {tagSelecionada && (
          <View style={{ marginTop: Spacing.lg }}>
            <Text style={styles.resultsTitle}>
              Tag: <Text style={{ color: TAG_COLORS[tagSelecionada] || Colors.accent }}>{tagSelecionada}</Text>
              {'  '}({noticias.length})
            </Text>
            {noticias.length === 0 ? (
              <Text style={styles.emptyText}>Nenhuma notícia encontrada para esta categoria.</Text>
            ) : (
              noticias.map(n => (
                <NoticiaCard key={n.id} noticia={n} onPress={() => router.push(`/noticia/${n.id}` as any)} />
              ))
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  label: { color: Colors.textMuted, fontSize: FontSize.sm, fontWeight: '600', marginBottom: Spacing.md },
  tagsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tagCard: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: Radius.md, borderWidth: 1, minWidth: 100, alignItems: 'center' },
  tagCardText: { fontSize: FontSize.sm, fontWeight: '700' },
  tagCount: { color: Colors.textDim, fontSize: FontSize.xs, marginTop: 2 },
  resultsTitle: { color: Colors.text, fontSize: FontSize.lg, fontWeight: '700', marginBottom: Spacing.md },
  emptyText: { color: Colors.textMuted, fontSize: FontSize.md, textAlign: 'center', marginTop: Spacing.xl },
});
