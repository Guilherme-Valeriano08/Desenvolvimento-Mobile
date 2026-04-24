import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, FontSize } from '@/constants/theme';
import { NOTICIAS_MOCK, TAGS_MOCK } from '@/constants/mockData';
import { RoleBadge, NoticiaCard } from '@/components/shared';
import { useAuth } from '@/context/AuthContext';
import { Ionicons } from '@expo/vector-icons';

export default function LeitorHomeScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [tagFiltro, setTagFiltro] = useState<string | null>(null);

  const noticias = tagFiltro
    ? NOTICIAS_MOCK.filter(n => n.publicada && n.tag === tagFiltro)
    : NOTICIAS_MOCK.filter(n => n.publicada);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <View style={styles.header}>
        <View>
          <RoleBadge role="leitor" />
          <Text style={styles.title}>Olá, {user?.name?.split(' ')[0]} 👋</Text>
        </View>
        <TouchableOpacity onPress={() => { logout(); router.replace('/'); }} style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={20} color={Colors.red} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={noticias}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: Spacing.md, paddingBottom: 40 }}
        ListHeaderComponent={
          <View>
            <Text style={styles.sectionLabel}>Filtrar por categoria</Text>
            <View style={styles.tagsRow}>
              <TouchableOpacity
                style={[styles.tagChip, !tagFiltro && styles.tagChipActive]}
                onPress={() => setTagFiltro(null)}
              >
                <Text style={[styles.tagChipText, !tagFiltro && { color: Colors.bg }]}>Todas</Text>
              </TouchableOpacity>
              {TAGS_MOCK.slice(0, 5).map(tag => (
                <TouchableOpacity
                  key={tag}
                  style={[styles.tagChip, tagFiltro === tag && styles.tagChipActive]}
                  onPress={() => setTagFiltro(tag === tagFiltro ? null : tag)}
                >
                  <Text style={[styles.tagChipText, tagFiltro === tag && { color: Colors.bg }]}>{tag}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.sectionLabel}>{noticias.length} notícias disponíveis</Text>
          </View>
        }
        renderItem={({ item }) => (
          <NoticiaCard
            noticia={item}
            onPress={() => router.push(`/noticia/${item.id}` as any)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border },
  title: { color: Colors.text, fontSize: FontSize.xl, fontWeight: '800', marginTop: 4 },
  logoutBtn: { padding: 8, backgroundColor: Colors.red + '22', borderRadius: 8 },
  sectionLabel: { color: Colors.textMuted, fontSize: FontSize.sm, fontWeight: '600', marginBottom: 8, marginTop: 4 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: Spacing.md },
  tagChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 99, backgroundColor: Colors.bgCard, borderWidth: 1, borderColor: Colors.border },
  tagChipActive: { backgroundColor: Colors.roles.leitor, borderColor: Colors.roles.leitor },
  tagChipText: { color: Colors.text, fontSize: FontSize.sm, fontWeight: '600' },
});
