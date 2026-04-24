import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';
import { NOTICIAS_MOCK } from '@/constants/mockData';
import { Card, ScreenHeader } from '@/components/shared';

interface ComentarioFlat {
  id: string;
  texto: string;
  autor: string;
  data: string;
  noticiaId: string;
  noticiaTitulo: string;
  aprovado: boolean;
}

function buildComentarios(): ComentarioFlat[] {
  const lista: ComentarioFlat[] = [];
  NOTICIAS_MOCK.forEach(n => {
    n.comentarios.forEach(c => {
      lista.push({ ...c, noticiaId: n.id, noticiaTitulo: n.titulo, aprovado: true });
    });
  });
  // Adicionar comentários fictícios para demo
  lista.push({ id: 'x1', texto: 'Notícia muito importante para nossa região!', autor: 'José Santos', data: '12 Abr', noticiaId: '1', noticiaTitulo: 'Festival de Arte Urbana', aprovado: false });
  lista.push({ id: 'x2', texto: 'Quando vai abrir a nova estação perto do centro?', autor: 'Fernanda Lima', data: '11 Abr', noticiaId: '2', noticiaTitulo: 'Nova Linha de Metrô', aprovado: true });
  return lista;
}

export default function ComentariosAdminScreen() {
  const [comentarios, setComentarios] = useState<ComentarioFlat[]>(buildComentarios());
  const [filtro, setFiltro] = useState<'todos' | 'aprovados' | 'pendentes'>('todos');

  const filtrados = filtro === 'aprovados'
    ? comentarios.filter(c => c.aprovado)
    : filtro === 'pendentes'
      ? comentarios.filter(c => !c.aprovado)
      : comentarios;

  const aprovar = (id: string) => setComentarios(prev => prev.map(c => c.id === id ? { ...c, aprovado: true } : c));
  const excluir = (id: string) => Alert.alert('Excluir', 'Confirmar exclusão do comentário?', [
    { text: 'Cancelar', style: 'cancel' },
    { text: 'Excluir', style: 'destructive', onPress: () => setComentarios(prev => prev.filter(c => c.id !== id)) },
  ]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScreenHeader title="Gerenciar Comentários" subtitle={`${comentarios.length} comentários`} />

      <View style={styles.filtros}>
        {(['todos', 'aprovados', 'pendentes'] as const).map(f => (
          <TouchableOpacity key={f} style={[styles.filtroBtn, filtro === f && styles.filtroBtnActive]} onPress={() => setFiltro(f)}>
            <Text style={[styles.filtroText, filtro === f && { color: Colors.bg }]}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtrados}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: Spacing.md, paddingBottom: 40 }}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: Spacing.sm }}>
            <View style={styles.comentHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{item.autor[0]}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.comentAutor}>{item.autor}</Text>
                <Text style={styles.comentNoticia} numberOfLines={1}>em: {item.noticiaTitulo}</Text>
              </View>
              <View style={[styles.statusPill, { backgroundColor: item.aprovado ? Colors.green + '22' : Colors.red + '22' }]}>
                <Text style={{ color: item.aprovado ? Colors.green : Colors.red, fontSize: FontSize.xs, fontWeight: '700' }}>
                  {item.aprovado ? '✓ OK' : '⏳ Pendente'}
                </Text>
              </View>
            </View>
            <Text style={styles.comentTexto}>"{item.texto}"</Text>
            <Text style={styles.comentData}>{item.data}</Text>
            <View style={styles.actions}>
              {!item.aprovado && (
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: Colors.green + '22' }]} onPress={() => aprovar(item.id)}>
                  <Ionicons name="checkmark-outline" size={14} color={Colors.green} />
                  <Text style={[styles.actionText, { color: Colors.green }]}>Aprovar</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: Colors.red + '22' }]} onPress={() => excluir(item.id)}>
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
  filtros: { flexDirection: 'row', gap: 8, padding: Spacing.md, paddingBottom: 0 },
  filtroBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 99, backgroundColor: Colors.bgCard, borderWidth: 1, borderColor: Colors.border },
  filtroBtnActive: { backgroundColor: Colors.roles.superadmin, borderColor: Colors.roles.superadmin },
  filtroText: { color: Colors.text, fontSize: FontSize.sm, fontWeight: '600' },
  comentHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.accent + '22', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: Colors.accent, fontWeight: '700' },
  comentAutor: { color: Colors.text, fontSize: FontSize.sm, fontWeight: '700' },
  comentNoticia: { color: Colors.textDim, fontSize: FontSize.xs },
  statusPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 99 },
  comentTexto: { color: Colors.textMuted, fontSize: FontSize.sm, fontStyle: 'italic', lineHeight: 20, marginBottom: 4 },
  comentData: { color: Colors.textDim, fontSize: FontSize.xs, marginBottom: Spacing.sm },
  actions: { flexDirection: 'row', gap: 8 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 6, borderRadius: Radius.sm },
  actionText: { fontSize: FontSize.xs, fontWeight: '700' },
});
