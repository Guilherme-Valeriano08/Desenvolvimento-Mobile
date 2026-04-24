import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Alert, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';
import { TAGS_MOCK, UFS_MOCK, CIDADES_MOCK } from '@/constants/mockData';
import { Card, ScreenHeader } from '@/components/shared';

type AbaConfig = 'tags' | 'ufs' | 'cidades' | 'perfis';

const PERFIS_MOCK = [
  { id: '1', nome: 'Super Admin', descricao: 'Acesso total ao sistema', permissoes: 'CRUD completo' },
  { id: '2', nome: 'Editor', descricao: 'Publica e edita qualquer notícia', permissoes: 'Pub/Despub, Editar' },
  { id: '3', nome: 'Autor', descricao: 'Cria e edita suas notícias', permissoes: 'CRUD próprias notícias' },
  { id: '4', nome: 'Leitor', descricao: 'Lê e comenta notícias', permissoes: 'Leitura + Comentários' },
];

export default function ConfigAdminScreen() {
  const [aba, setAba] = useState<AbaConfig>('tags');
  const [tags, setTags] = useState<string[]>(TAGS_MOCK);
  const [cidades, setCidades] = useState<string[]>(CIDADES_MOCK);
  const [novoItem, setNovoItem] = useState('');

  const handleAdd = () => {
    if (!novoItem.trim()) return;
    if (aba === 'tags') setTags(prev => [...prev, novoItem.trim()]);
    if (aba === 'cidades') setCidades(prev => [...prev, novoItem.trim()]);
    setNovoItem('');
  };

  const handleRemover = (item: string) => {
    Alert.alert('Remover', `Remover "${item}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Remover', style: 'destructive', onPress: () => {
        if (aba === 'tags') setTags(prev => prev.filter(t => t !== item));
        if (aba === 'cidades') setCidades(prev => prev.filter(c => c !== item));
      }},
    ]);
  };

  const abas: { key: AbaConfig; label: string; icon: string }[] = [
    { key: 'tags', label: 'Tags', icon: 'pricetag-outline' },
    { key: 'ufs', label: 'UFs', icon: 'map-outline' },
    { key: 'cidades', label: 'Cidades', icon: 'business-outline' },
    { key: 'perfis', label: 'Perfis', icon: 'shield-outline' },
  ];

  const podeEditar = aba === 'tags' || aba === 'cidades';
  const listaAtual = aba === 'tags' ? tags : aba === 'ufs' ? UFS_MOCK : aba === 'cidades' ? cidades : [];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScreenHeader title="Configurações" subtitle="CRUDs do sistema" />

      {/* Abas */}
      <View style={styles.abas}>
        {abas.map(a => (
          <TouchableOpacity key={a.key} style={[styles.aba, aba === a.key && styles.abaActive]} onPress={() => setAba(a.key)}>
            <Ionicons name={a.icon as any} size={16} color={aba === a.key ? Colors.bg : Colors.textMuted} />
            <Text style={[styles.abaText, aba === a.key && { color: Colors.bg }]}>{a.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={{ padding: Spacing.md, paddingBottom: 40 }}>
        {/* Input adicionar */}
        {podeEditar && (
          <View style={styles.addRow}>
            <TextInput
              style={styles.addInput}
              placeholder={`Novo(a) ${aba}...`}
              placeholderTextColor={Colors.textDim}
              value={novoItem}
              onChangeText={setNovoItem}
            />
            <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
              <Ionicons name="add" size={22} color={Colors.bg} />
            </TouchableOpacity>
          </View>
        )}

        {/* Lista de perfis */}
        {aba === 'perfis' ? (
          PERFIS_MOCK.map(perfil => (
            <Card key={perfil.id} style={{ marginBottom: 8 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.perfilNome}>{perfil.nome}</Text>
                  <Text style={styles.perfilDesc}>{perfil.descricao}</Text>
                  <Text style={styles.perfilPerm}>Permissões: {perfil.permissoes}</Text>
                </View>
                <TouchableOpacity onPress={() => Alert.alert('Editar Perfil', 'Abriria editor de permissões')}>
                  <Ionicons name="pencil-outline" size={18} color={Colors.accent} />
                </TouchableOpacity>
              </View>
            </Card>
          ))
        ) : (
          <View style={styles.chipsGrid}>
            {(listaAtual as string[]).map(item => (
              <View key={item} style={styles.itemChip}>
                <Text style={styles.itemChipText}>{item}</Text>
                {podeEditar && (
                  <TouchableOpacity onPress={() => handleRemover(item)}>
                    <Ionicons name="close-circle" size={16} color={Colors.red} />
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  abas: { flexDirection: 'row', padding: Spacing.md, gap: 8 },
  aba: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, paddingVertical: 8, borderRadius: Radius.md, backgroundColor: Colors.bgCard, borderWidth: 1, borderColor: Colors.border },
  abaActive: { backgroundColor: Colors.roles.superadmin, borderColor: Colors.roles.superadmin },
  abaText: { color: Colors.textMuted, fontSize: FontSize.xs, fontWeight: '700' },
  addRow: { flexDirection: 'row', gap: 8, marginBottom: Spacing.md },
  addInput: { flex: 1, backgroundColor: Colors.bgElevated, borderRadius: Radius.md, paddingHorizontal: Spacing.md, paddingVertical: 10, color: Colors.text, fontSize: FontSize.md, borderWidth: 1, borderColor: Colors.border },
  addBtn: { width: 46, height: 46, borderRadius: Radius.md, backgroundColor: Colors.roles.superadmin, alignItems: 'center', justifyContent: 'center' },
  chipsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  itemChip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: Colors.bgCard, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border },
  itemChipText: { color: Colors.text, fontSize: FontSize.sm, fontWeight: '600' },
  perfilNome: { color: Colors.text, fontSize: FontSize.md, fontWeight: '700', marginBottom: 2 },
  perfilDesc: { color: Colors.textMuted, fontSize: FontSize.sm, marginBottom: 4 },
  perfilPerm: { color: Colors.roles.superadmin, fontSize: FontSize.xs, fontWeight: '600' },
});
