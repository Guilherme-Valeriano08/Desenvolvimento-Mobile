import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';
import { NOTICIAS_MOCK } from '@/constants/mockData';
import { useAuth } from '@/context/AuthContext';
import { ScreenHeader, NoticiaCard, Button, EmptyState, RoleBadge } from '@/components/shared';

export default function MinhasNoticiasScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const minhasNoticias = NOTICIAS_MOCK.filter(n => n.autor === user?.name || true); // mock: mostra todas

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <View style={styles.header}>
        <View>
          <RoleBadge role="autor" />
          <Text style={styles.title}>Minhas Notícias</Text>
        </View>
        <TouchableOpacity onPress={() => { logout(); router.replace('/'); }} style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={20} color={Colors.red} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={minhasNoticias}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: Spacing.md, paddingBottom: 40 }}
        ListHeaderComponent={
          <Button label="Nova Notícia" onPress={() => router.push('/autor/nova')} icon="add-circle-outline" style={{ marginBottom: Spacing.md }} />
        }
        ListEmptyComponent={<EmptyState icon="newspaper-outline" title="Nenhuma notícia ainda" subtitle="Crie sua primeira notícia!" />}
        renderItem={({ item }) => (
          <NoticiaCard
            noticia={item}
            showStatus
            onPress={() => router.push(`/autor/editar?id=${item.id}` as any)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border },
  title: { color: Colors.text, fontSize: FontSize.xl, fontWeight: '800', marginTop: 4 },
  logoutBtn: { padding: 8, backgroundColor: Colors.red + '22', borderRadius: Radius.md },
});
