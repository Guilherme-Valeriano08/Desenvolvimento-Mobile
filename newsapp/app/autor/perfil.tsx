import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { Card, Button, RoleBadge, Divider } from '@/components/shared';
import { NOTICIAS_MOCK } from '@/constants/mockData';

export default function PerfilAutorScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const totalNoticias = NOTICIAS_MOCK.length;
  const publicadas = NOTICIAS_MOCK.filter(n => n.publicada).length;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScrollView contentContainerStyle={{ padding: Spacing.md, paddingBottom: 40 }}>
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.name[0] || 'A'}</Text>
          </View>
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.email}>{user?.email}</Text>
          <RoleBadge role={user?.role || 'autor'} />
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { label: 'Total', value: totalNoticias, icon: 'newspaper-outline', color: Colors.accent },
            { label: 'Publicadas', value: publicadas, icon: 'checkmark-circle-outline', color: Colors.green },
            { label: 'Rascunhos', value: totalNoticias - publicadas, icon: 'document-outline', color: Colors.textMuted },
          ].map(stat => (
            <Card key={stat.label} style={styles.statCard}>
              <Ionicons name={stat.icon as any} size={22} color={stat.color} />
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </Card>
          ))}
        </View>

        <Divider />

        {/* Ações */}
        <Text style={styles.sectionTitle}>Ações</Text>
        {[
          { icon: 'person-outline', label: 'Editar informações pessoais', color: Colors.text },
          { icon: 'lock-closed-outline', label: 'Alterar senha', color: Colors.text },
          { icon: 'notifications-outline', label: 'Notificações', color: Colors.text },
        ].map(item => (
          <Card key={item.label} onPress={() => {}} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <Ionicons name={item.icon as any} size={20} color={Colors.accent} />
            <Text style={{ color: item.color, flex: 1, fontSize: FontSize.md }}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={16} color={Colors.textDim} />
          </Card>
        ))}

        <Divider />
        <Button label="Sair da conta" onPress={() => { logout(); router.replace('/'); }} variant="danger" icon="log-out-outline" />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  avatarSection: { alignItems: 'center', paddingVertical: Spacing.xl, gap: 8 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.roles.autor + '33', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: Colors.roles.autor },
  avatarText: { color: Colors.roles.autor, fontSize: 32, fontWeight: '800' },
  name: { color: Colors.text, fontSize: FontSize.xl, fontWeight: '700' },
  email: { color: Colors.textMuted, fontSize: FontSize.sm },
  statsRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.md },
  statCard: { flex: 1, alignItems: 'center', gap: 4, padding: Spacing.md },
  statValue: { fontSize: FontSize.xxl, fontWeight: '800' },
  statLabel: { color: Colors.textMuted, fontSize: FontSize.xs },
  sectionTitle: { color: Colors.textMuted, fontSize: FontSize.sm, fontWeight: '700', letterSpacing: 1, marginBottom: Spacing.sm },
});
