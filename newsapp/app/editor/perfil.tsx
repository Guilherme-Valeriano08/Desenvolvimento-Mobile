import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, Radius } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { Card, Button, RoleBadge, Divider } from '@/components/shared';
import { NOTICIAS_MOCK } from '@/constants/mockData';

export default function PerfilEditorScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const publicadas = NOTICIAS_MOCK.filter(n => n.publicada).length;
  const totalComentarios = NOTICIAS_MOCK.reduce((acc, n) => acc + n.comentarios.length, 0);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScrollView contentContainerStyle={{ padding: Spacing.md, paddingBottom: 40 }}>
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.name[0] || 'E'}</Text>
          </View>
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.email}>{user?.email}</Text>
          <RoleBadge role="editor" />
        </View>

        <View style={styles.statsRow}>
          {[
            { label: 'Publicadas', value: publicadas, icon: 'checkmark-circle-outline', color: Colors.green },
            { label: 'Comentários', value: totalComentarios, icon: 'chatbubble-outline', color: Colors.roles.editor },
            { label: 'Autores', value: 3, icon: 'people-outline', color: Colors.accent },
          ].map(stat => (
            <Card key={stat.label} style={styles.statCard}>
              <Ionicons name={stat.icon as any} size={22} color={stat.color} />
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </Card>
          ))}
        </View>

        <Divider />
        <Text style={styles.sectionTitle}>Permissões do Editor</Text>
        {[
          { icon: 'eye-outline', label: 'Publicar / Despublicar notícias', ok: true },
          { icon: 'pencil-outline', label: 'Editar qualquer notícia', ok: true },
          { icon: 'chatbubbles-outline', label: 'Moderar comentários', ok: true },
          { icon: 'trash-outline', label: 'Excluir conteúdo', ok: false },
        ].map(item => (
          <Card key={item.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <Ionicons name={item.icon as any} size={20} color={item.ok ? Colors.roles.editor : Colors.textDim} />
            <Text style={{ color: item.ok ? Colors.text : Colors.textDim, flex: 1 }}>{item.label}</Text>
            <Ionicons name={item.ok ? 'checkmark-circle' : 'close-circle'} size={18} color={item.ok ? Colors.green : Colors.textDim} />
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
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.roles.editor + '33', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: Colors.roles.editor },
  avatarText: { color: Colors.roles.editor, fontSize: 32, fontWeight: '800' },
  name: { color: Colors.text, fontSize: FontSize.xl, fontWeight: '700' },
  email: { color: Colors.textMuted, fontSize: FontSize.sm },
  statsRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.md },
  statCard: { flex: 1, alignItems: 'center', gap: 4, padding: Spacing.md },
  statValue: { fontSize: FontSize.xxl, fontWeight: '800' },
  statLabel: { color: Colors.textMuted, fontSize: FontSize.xs },
  sectionTitle: { color: Colors.textMuted, fontSize: FontSize.sm, fontWeight: '700', letterSpacing: 1, marginBottom: Spacing.sm },
});
