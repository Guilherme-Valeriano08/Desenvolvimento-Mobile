import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, Radius } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { Card, Button, RoleBadge, Divider } from '@/components/shared';

export default function PerfilLeitorScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScrollView contentContainerStyle={{ padding: Spacing.md, paddingBottom: 40 }}>
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.name[0] || 'L'}</Text>
          </View>
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.email}>{user?.email}</Text>
          <RoleBadge role="leitor" />
        </View>

        <View style={styles.statsRow}>
          {[
            { label: 'Lidas', value: '12', icon: 'eye-outline', color: Colors.roles.leitor },
            { label: 'Comentários', value: '3', icon: 'chatbubble-outline', color: Colors.accent },
            { label: 'Favoritas', value: '5', icon: 'heart-outline', color: Colors.red },
          ].map(stat => (
            <Card key={stat.label} style={styles.statCard}>
              <Ionicons name={stat.icon as any} size={22} color={stat.color} />
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </Card>
          ))}
        </View>

        <Divider />

        <Text style={styles.sectionTitle}>Configurações</Text>
        {[
          { icon: 'person-outline', label: 'Editar perfil' },
          { icon: 'notifications-outline', label: 'Notificações' },
          { icon: 'heart-outline', label: 'Notícias favoritas' },
          { icon: 'chatbubbles-outline', label: 'Meus comentários' },
        ].map(item => (
          <Card key={item.label} onPress={() => {}} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <Ionicons name={item.icon as any} size={20} color={Colors.roles.leitor} />
            <Text style={{ color: Colors.text, flex: 1, fontSize: FontSize.md }}>{item.label}</Text>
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
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.roles.leitor + '33', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: Colors.roles.leitor },
  avatarText: { color: Colors.roles.leitor, fontSize: 32, fontWeight: '800' },
  name: { color: Colors.text, fontSize: FontSize.xl, fontWeight: '700' },
  email: { color: Colors.textMuted, fontSize: FontSize.sm },
  statsRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.md },
  statCard: { flex: 1, alignItems: 'center', gap: 4, padding: Spacing.md },
  statValue: { fontSize: FontSize.xxl, fontWeight: '800' },
  statLabel: { color: Colors.textMuted, fontSize: FontSize.xs },
  sectionTitle: { color: Colors.textMuted, fontSize: FontSize.sm, fontWeight: '700', letterSpacing: 1, marginBottom: Spacing.sm },
});
