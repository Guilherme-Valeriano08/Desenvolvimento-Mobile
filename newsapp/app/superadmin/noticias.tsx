import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';
import { NOTICIAS_MOCK, Noticia } from '@/constants/mockData';
import { Card, TagBadge, ScreenHeader } from '@/components/shared';
import { useRouter } from 'expo-router';

export default function AdminNoticiasScreen() {
  const router = useRouter();
  const [noticias, setNoticias] = useState<Noticia[]>(NOTICIAS_MOCK);

  const handleExcluir = (id: string) => {
    Alert.alert('Confirmar exclusão', 'Deseja realmente excluir esta notícia?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => setNoticias(prev => prev.filter(n => n.id !== id)) },
    ]);
  };

  const togglePublicada = (id: string) => {
    setNoticias(prev => prev.map(n => n.id === id ? { ...n, publicada: !n.publicada } : n));
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScreenHeader title="CRUD Notícias" subtitle={`${noticias.length} registros`} />
      <FlatList
        data={noticias}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: Spacing.md, paddingBottom: 40 }}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: Spacing.sm }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
              <TagBadge label={item.tag} />
              <Text style={{ color: item.publicada ? Colors.green : Colors.red, fontSize: FontSize.xs, fontWeight: '700' }}>
                {item.publicada ? '● PUB' : '○ RASCUNHO'}
              </Text>
            </View>
            <Text style={styles.itemTitle} numberOfLines={1}>{item.titulo}</Text>
            <Text style={styles.itemMeta}>por {item.autor} · {item.uf} · {item.data}</Text>
            <View style={styles.actions}>
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: Colors.blue + '22' }]} onPress={() => togglePublicada(item.id)}>
                <Ionicons name={item.publicada ? 'eye-off-outline' : 'eye-outline'} size={14} color={Colors.blue} />
                <Text style={[styles.actionText, { color: Colors.blue }]}>{item.publicada ? 'Despub.' : 'Publicar'}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: Colors.accent + '22' }]} onPress={() => Alert.alert('Editar', 'Abriria formulário de edição')}>
                <Ionicons name="pencil-outline" size={14} color={Colors.accent} />
                <Text style={[styles.actionText, { color: Colors.accent }]}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: Colors.red + '22' }]} onPress={() => handleExcluir(item.id)}>
                <Ionicons name="trash-outline" size={14} color={Colors.red} />
                <Text style={[styles.actionText, { color: Colors.red }]}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </Card>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  itemTitle: { color: Colors.text, fontSize: FontSize.md, fontWeight: '700', marginBottom: 2 },
  itemMeta: { color: Colors.textDim, fontSize: FontSize.xs, marginBottom: Spacing.sm },
  actions: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 6, borderRadius: Radius.sm },
  actionText: { fontSize: FontSize.xs, fontWeight: '700' },
});
