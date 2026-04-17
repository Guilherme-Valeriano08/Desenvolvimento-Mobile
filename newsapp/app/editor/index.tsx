import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';
import { NOTICIAS_MOCK, Noticia } from '@/constants/mockData';
import { useAuth } from '@/context/AuthContext';
import { RoleBadge, Card, TagBadge, Button } from '@/components/shared';

export default function EditorPainelScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [noticias, setNoticias] = useState<Noticia[]>(NOTICIAS_MOCK);
  const [filtro, setFiltro] = useState<'todas' | 'publicadas' | 'rascunhos'>('todas');

  const noticiasFiltradas = filtro === 'publicadas'
    ? noticias.filter(n => n.publicada)
    : filtro === 'rascunhos'
      ? noticias.filter(n => !n.publicada)
      : noticias;

  const togglePublicacao = (id: string) => {
    setNoticias(prev => prev.map(n => n.id === id ? { ...n, publicada: !n.publicada } : n));
    const noticia = noticias.find(n => n.id === id);
    const acao = noticia?.publicada ? 'despublicada' : 'publicada';
    Alert.alert('Sucesso', `Notícia ${acao} com sucesso!`);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <View style={styles.header}>
        <View>
          <RoleBadge role="editor" />
          <Text style={styles.title}>Painel do Editor</Text>
        </View>
        <TouchableOpacity onPress={() => { logout(); router.replace('/'); }} style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={20} color={Colors.red} />
        </TouchableOpacity>
      </View>

      {/* Stats rápidas */}
      <View style={styles.statsRow}>
        {[
          { label: 'Total', value: noticias.length, color: Colors.roles.editor },
          { label: 'Publicadas', value: noticias.filter(n => n.publicada).length, color: Colors.green },
          { label: 'Rascunhos', value: noticias.filter(n => !n.publicada).length, color: Colors.red },
        ].map(s => (
          <View key={s.label} style={[styles.statBox, { borderColor: s.color + '44' }]}>
            <Text style={[styles.statVal, { color: s.color }]}>{s.value}</Text>
            <Text style={styles.statLbl}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Filtros */}
      <View style={styles.filtros}>
        {(['todas', 'publicadas', 'rascunhos'] as const).map(f => (
          <TouchableOpacity key={f} style={[styles.filtroBtn, filtro === f && styles.filtroBtnActive]} onPress={() => setFiltro(f)}>
            <Text style={[styles.filtroText, filtro === f && { color: Colors.bg }]}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={noticiasFiltradas}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: Spacing.md, paddingBottom: 40 }}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: Spacing.sm }}>
            <View style={styles.cardHeader}>
              <TagBadge label={item.tag} />
              <View style={[styles.statusPill, { backgroundColor: item.publicada ? Colors.green + '22' : Colors.red + '22' }]}>
                <Text style={{ color: item.publicada ? Colors.green : Colors.red, fontSize: FontSize.xs, fontWeight: '700' }}>
                  {item.publicada ? '● PUB' : '○ RASCUNHO'}
                </Text>
              </View>
            </View>
            <Text style={styles.cardTitle} numberOfLines={2}>{item.titulo}</Text>
            <Text style={styles.cardAutor}>por {item.autor} · {item.uf}</Text>
            <View style={styles.cardActions}>
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: item.publicada ? Colors.red + '22' : Colors.green + '22' }]}
                onPress={() => togglePublicacao(item.id)}
              >
                <Ionicons name={item.publicada ? 'eye-off-outline' : 'eye-outline'} size={16} color={item.publicada ? Colors.red : Colors.green} />
                <Text style={{ color: item.publicada ? Colors.red : Colors.green, fontSize: FontSize.xs, fontWeight: '700' }}>
                  {item.publicada ? 'Despublicar' : 'Publicar'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: Colors.roles.editor + '22' }]}
                onPress={() => router.push(`/editor/editar?id=${item.id}` as any)}
              >
                <Ionicons name="pencil-outline" size={16} color={Colors.roles.editor} />
                <Text style={{ color: Colors.roles.editor, fontSize: FontSize.xs, fontWeight: '700' }}>Editar</Text>
              </TouchableOpacity>
            </View>
          </Card>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border },
  title: { color: Colors.text, fontSize: FontSize.xl, fontWeight: '800', marginTop: 4 },
  logoutBtn: { padding: 8, backgroundColor: Colors.red + '22', borderRadius: 8 },
  statsRow: { flexDirection: 'row', gap: Spacing.sm, padding: Spacing.md },
  statBox: { flex: 1, alignItems: 'center', backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: Spacing.md, borderWidth: 1 },
  statVal: { fontSize: FontSize.xxl, fontWeight: '800' },
  statLbl: { color: Colors.textMuted, fontSize: FontSize.xs, marginTop: 2 },
  filtros: { flexDirection: 'row', gap: 8, paddingHorizontal: Spacing.md, marginBottom: Spacing.sm },
  filtroBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: Radius.full, backgroundColor: Colors.bgCard, borderWidth: 1, borderColor: Colors.border },
  filtroBtnActive: { backgroundColor: Colors.roles.editor, borderColor: Colors.roles.editor },
  filtroText: { color: Colors.text, fontSize: FontSize.sm, fontWeight: '600' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  cardTitle: { color: Colors.text, fontSize: FontSize.md, fontWeight: '700', marginBottom: 4 },
  cardAutor: { color: Colors.textDim, fontSize: FontSize.xs, marginBottom: Spacing.sm },
  cardActions: { flexDirection: 'row', gap: 8, marginTop: 4 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 7, borderRadius: Radius.md },
  statusPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radius.full },
});
