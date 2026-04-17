import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';
import { NOTICIAS_MOCK, TAGS_MOCK } from '@/constants/mockData';
import { NoticiaCard, TagBadge } from '@/components/shared';

export default function HomeScreen() {
  const router = useRouter();
  const [tagSelecionada, setTagSelecionada] = useState<string | null>(null);

  const noticiasFiltradas = tagSelecionada
    ? NOTICIAS_MOCK.filter(n => n.tag === tagSelecionada && n.publicada)
    : NOTICIAS_MOCK.filter(n => n.publicada);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>📰 NewsApp</Text>
          <Text style={styles.logoSub}>Portal de Notícias Local</Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/busca-uf')}>
            <Ionicons name="map-outline" size={22} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/busca-tag')}>
            <Ionicons name="pricetag-outline" size={22} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.loginBtn} onPress={() => router.push('/login')}>
            <Ionicons name="person-outline" size={16} color={Colors.bg} />
            <Text style={styles.loginBtnText}>Entrar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Hero */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Fique por dentro</Text>
        <Text style={styles.heroSub}>As últimas notícias da sua região</Text>
      </View>

      {/* Tags filtro */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tagsScroll} contentContainerStyle={{ paddingHorizontal: Spacing.md, gap: 8 }}>
        <TouchableOpacity
          style={[styles.tagChip, !tagSelecionada && styles.tagChipActive]}
          onPress={() => setTagSelecionada(null)}
        >
          <Text style={[styles.tagChipText, !tagSelecionada && { color: Colors.bg }]}>Todas</Text>
        </TouchableOpacity>
        {TAGS_MOCK.map(tag => (
          <TouchableOpacity
            key={tag}
            style={[styles.tagChip, tagSelecionada === tag && styles.tagChipActive]}
            onPress={() => setTagSelecionada(tag === tagSelecionada ? null : tag)}
          >
            <Text style={[styles.tagChipText, tagSelecionada === tag && { color: Colors.bg }]}>{tag}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Notícias */}
      <ScrollView style={styles.list} contentContainerStyle={{ padding: Spacing.md, paddingBottom: 40 }}>
        {noticiasFiltradas.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="newspaper-outline" size={48} color={Colors.textDim} />
            <Text style={styles.emptyText}>Nenhuma notícia encontrada</Text>
          </View>
        ) : (
          noticiasFiltradas.map(noticia => (
            <NoticiaCard
              key={noticia.id}
              noticia={noticia}
              onPress={() => router.push(`/noticia/${noticia.id}` as any)}
            />
          ))
        )}

        {/* Ações públicas */}
        <View style={styles.publicActions}>
          <Text style={styles.publicActionsTitle}>Acesso rápido</Text>
          <View style={styles.publicActionsRow}>
            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/cadastro')}>
              <Ionicons name="person-add-outline" size={24} color={Colors.accent} />
              <Text style={styles.actionCardText}>Cadastrar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/busca-uf')}>
              <Ionicons name="map-outline" size={24} color={Colors.blue} />
              <Text style={styles.actionCardText}>Busca por UF</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/busca-tag')}>
              <Ionicons name="pricetag-outline" size={24} color={Colors.purple} />
              <Text style={styles.actionCardText}>Busca por Tag</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.md, paddingVertical: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border },
  logo: { color: Colors.text, fontSize: FontSize.xl, fontWeight: '800' },
  logoSub: { color: Colors.textDim, fontSize: FontSize.xs },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  iconBtn: { padding: 6, backgroundColor: Colors.bgElevated, borderRadius: Radius.sm },
  loginBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: Colors.accent, paddingHorizontal: 12, paddingVertical: 6, borderRadius: Radius.full },
  loginBtnText: { color: Colors.bg, fontSize: FontSize.sm, fontWeight: '700' },
  hero: { padding: Spacing.md, paddingBottom: Spacing.sm },
  heroTitle: { color: Colors.text, fontSize: FontSize.xxl, fontWeight: '800' },
  heroSub: { color: Colors.textMuted, fontSize: FontSize.md, marginTop: 2 },
  tagsScroll: { maxHeight: 44 },
  tagChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: Radius.full, backgroundColor: Colors.bgElevated, borderWidth: 1, borderColor: Colors.border },
  tagChipActive: { backgroundColor: Colors.accent, borderColor: Colors.accent },
  tagChipText: { color: Colors.text, fontSize: FontSize.sm, fontWeight: '600' },
  list: { flex: 1 },
  empty: { alignItems: 'center', justifyContent: 'center', paddingVertical: 60, gap: 12 },
  emptyText: { color: Colors.textMuted, fontSize: FontSize.md },
  publicActions: { marginTop: Spacing.xl, padding: Spacing.md, backgroundColor: Colors.bgCard, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.border },
  publicActionsTitle: { color: Colors.textMuted, fontSize: FontSize.sm, fontWeight: '600', marginBottom: Spacing.md },
  publicActionsRow: { flexDirection: 'row', gap: Spacing.sm },
  actionCard: { flex: 1, alignItems: 'center', gap: 6, backgroundColor: Colors.bgElevated, padding: Spacing.md, borderRadius: Radius.md },
  actionCardText: { color: Colors.textMuted, fontSize: FontSize.xs, textAlign: 'center', fontWeight: '600' },
});
