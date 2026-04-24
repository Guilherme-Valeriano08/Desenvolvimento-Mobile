import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';
import { NOTICIAS_MOCK, UFS_MOCK } from '@/constants/mockData';
import { ScreenHeader, NoticiaCard } from '@/components/shared';

export default function BuscaUFScreen() {
  const router = useRouter();
  const [ufSelecionada, setUfSelecionada] = useState<string | null>(null);

  const noticias = ufSelecionada
    ? NOTICIAS_MOCK.filter(n => n.uf === ufSelecionada && n.publicada)
    : [];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScreenHeader title="Busca por UF" subtitle="Filtre notícias por estado" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={{ padding: Spacing.md, paddingBottom: 40 }}>
        <Text style={styles.label}>Selecione um estado:</Text>
        <View style={styles.ufsGrid}>
          {UFS_MOCK.map(uf => (
            <TouchableOpacity
              key={uf}
              style={[styles.ufChip, ufSelecionada === uf && styles.ufChipActive]}
              onPress={() => setUfSelecionada(uf === ufSelecionada ? null : uf)}
            >
              <Text style={[styles.ufText, ufSelecionada === uf && styles.ufTextActive]}>{uf}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {ufSelecionada && (
          <View style={{ marginTop: Spacing.lg }}>
            <Text style={styles.resultsTitle}>
              Notícias de <Text style={{ color: Colors.accent }}>{ufSelecionada}</Text> ({noticias.length})
            </Text>
            {noticias.length === 0 ? (
              <Text style={styles.emptyText}>Nenhuma notícia encontrada para este estado.</Text>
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
  ufsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  ufChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: Radius.md, backgroundColor: Colors.bgCard, borderWidth: 1, borderColor: Colors.border, minWidth: 50, alignItems: 'center' },
  ufChipActive: { backgroundColor: Colors.accent, borderColor: Colors.accent },
  ufText: { color: Colors.text, fontSize: FontSize.sm, fontWeight: '600' },
  ufTextActive: { color: Colors.bg },
  resultsTitle: { color: Colors.text, fontSize: FontSize.lg, fontWeight: '700', marginBottom: Spacing.md },
  emptyText: { color: Colors.textMuted, fontSize: FontSize.md, textAlign: 'center', marginTop: Spacing.xl },
});
