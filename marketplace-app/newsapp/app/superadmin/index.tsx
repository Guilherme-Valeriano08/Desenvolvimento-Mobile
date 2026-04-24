import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { NOTICIAS_MOCK, TAGS_MOCK, UFS_MOCK, CIDADES_MOCK } from '@/constants/mockData';
import { RoleBadge, Card } from '@/components/shared';

const CRUDS = [
  { label: 'CRUD Cidades', icon: 'business-outline', color: Colors.blue, count: CIDADES_MOCK.length, screen: '/superadmin/config' },
  { label: 'CRUD Tags', icon: 'pricetag-outline', color: Colors.purple, count: TAGS_MOCK.length, screen: '/superadmin/config' },
  { label: 'CRUD Perfis', icon: 'shield-outline', color: Colors.accent, count: 5, screen: '/superadmin/usuarios' },
  { label: 'CRUD UF', icon: 'map-outline', color: Colors.green, count: UFS_MOCK.length, screen: '/superadmin/config' },
  { label: 'CRUD Notícias', icon: 'newspaper-outline', color: Colors.roles.superadmin, count: NOTICIAS_MOCK.length, screen: '/superadmin/noticias' },
  { label: 'CRUD Usuários', icon: 'people-outline', color: '#E8A547', count: 42, screen: '/superadmin/usuarios' },
];

export default function DashboardScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const totalComentarios = NOTICIAS_MOCK.reduce((acc, n) => acc + n.comentarios.length, 0);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <View style={styles.header}>
        <View>
          <RoleBadge role="superadmin" />
          <Text style={styles.title}>Dashboard</Text>
        </View>
        <TouchableOpacity onPress={() => { logout(); router.replace('/'); }} style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={20} color={Colors.red} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: Spacing.md, paddingBottom: 40 }}>
        {/* KPIs */}
        <Text style={styles.sectionTitle}>Visão Geral do Sistema</Text>
        <View style={styles.kpisGrid}>
          {[
            { label: 'Notícias', value: NOTICIAS_MOCK.length, icon: 'newspaper-outline', color: Colors.accent },
            { label: 'Publicadas', value: NOTICIAS_MOCK.filter(n => n.publicada).length, icon: 'eye-outline', color: Colors.green },
            { label: 'Usuários', value: 42, icon: 'people-outline', color: Colors.blue },
            { label: 'Comentários', value: totalComentarios, icon: 'chatbubble-outline', color: Colors.purple },
            { label: 'Tags', value: TAGS_MOCK.length, icon: 'pricetag-outline', color: '#E8A547' },
            { label: 'Estados (UF)', value: UFS_MOCK.length, icon: 'map-outline', color: Colors.roles.superadmin },
          ].map(kpi => (
            <View key={kpi.label} style={[styles.kpiCard, { borderColor: kpi.color + '33' }]}>
              <Ionicons name={kpi.icon as any} size={20} color={kpi.color} />
              <Text style={[styles.kpiValue, { color: kpi.color }]}>{kpi.value}</Text>
              <Text style={styles.kpiLabel}>{kpi.label}</Text>
            </View>
          ))}
        </View>

        {/* CRUDs */}
        <Text style={styles.sectionTitle}>Gerenciamento</Text>
        <View style={styles.crudsGrid}>
          {CRUDS.map(crud => (
            <TouchableOpacity key={crud.label} style={[styles.crudCard, { borderColor: crud.color + '44' }]} onPress={() => router.push(crud.screen as any)} activeOpacity={0.8}>
              <View style={[styles.crudIcon, { backgroundColor: crud.color + '22' }]}>
                <Ionicons name={crud.icon as any} size={24} color={crud.color} />
              </View>
              <Text style={[styles.crudLabel, { color: crud.color }]}>{crud.label}</Text>
              <Text style={styles.crudCount}>{crud.count} registros</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Ação comentários */}
        <TouchableOpacity style={styles.comentariosCard} onPress={() => router.push('/superadmin/comentarios' as any)}>
          <View style={styles.comentariosLeft}>
            <Ionicons name="chatbubbles-outline" size={28} color={Colors.purple} />
            <View>
              <Text style={styles.comentariosTitle}>Gerenciar Comentários</Text>
              <Text style={styles.comentariosSub}>{totalComentarios} comentários no sistema</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={Colors.textDim} />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border },
  title: { color: Colors.text, fontSize: FontSize.xl, fontWeight: '800', marginTop: 4 },
  logoutBtn: { padding: 8, backgroundColor: Colors.red + '22', borderRadius: 8 },
  sectionTitle: { color: Colors.textMuted, fontSize: FontSize.sm, fontWeight: '700', letterSpacing: 1, marginBottom: Spacing.md, marginTop: Spacing.sm },
  kpisGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginBottom: Spacing.lg },
  kpiCard: { width: '30%', flexGrow: 1, alignItems: 'center', backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: Spacing.md, borderWidth: 1, gap: 4 },
  kpiValue: { fontSize: FontSize.xxl, fontWeight: '800' },
  kpiLabel: { color: Colors.textMuted, fontSize: FontSize.xs },
  crudsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginBottom: Spacing.lg },
  crudCard: { width: '47%', flexGrow: 1, backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: Spacing.md, borderWidth: 1, alignItems: 'center', gap: 6 },
  crudIcon: { width: 48, height: 48, borderRadius: Radius.md, alignItems: 'center', justifyContent: 'center' },
  crudLabel: { fontSize: FontSize.sm, fontWeight: '700', textAlign: 'center' },
  crudCount: { color: Colors.textDim, fontSize: FontSize.xs },
  comentariosCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: Colors.bgCard, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: Colors.purple + '44' },
  comentariosLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  comentariosTitle: { color: Colors.text, fontSize: FontSize.md, fontWeight: '700' },
  comentariosSub: { color: Colors.textMuted, fontSize: FontSize.xs },
});
