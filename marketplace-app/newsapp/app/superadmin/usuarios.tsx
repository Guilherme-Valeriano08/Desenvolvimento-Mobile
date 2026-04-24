import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';
import { Card, RoleBadge, ScreenHeader, Button } from '@/components/shared';

interface Usuario {
  id: string;
  nome: string;
  email: string;
  perfil: 'autor' | 'leitor' | 'editor' | 'superadmin';
  ativo: boolean;
  cidade: string;
}

const USUARIOS_MOCK: Usuario[] = [
  { id: '1', nome: 'Carlos Autor', email: 'carlos@news.com', perfil: 'autor', ativo: true, cidade: 'São Paulo' },
  { id: '2', nome: 'Maria Leitora', email: 'maria@news.com', perfil: 'leitor', ativo: true, cidade: 'Rio de Janeiro' },
  { id: '3', nome: 'João Editor', email: 'joao@news.com', perfil: 'editor', ativo: true, cidade: 'Curitiba' },
  { id: '4', nome: 'Ana Silva', email: 'ana@news.com', perfil: 'leitor', ativo: false, cidade: 'Belo Horizonte' },
  { id: '5', nome: 'Pedro Costa', email: 'pedro@news.com', perfil: 'autor', ativo: true, cidade: 'Salvador' },
];

export default function AdminUsuariosScreen() {
  const [usuarios, setUsuarios] = useState<Usuario[]>(USUARIOS_MOCK);

  const toggleAtivo = (id: string) => {
    setUsuarios(prev => prev.map(u => u.id === id ? { ...u, ativo: !u.ativo } : u));
  };

  const handleExcluir = (id: string) => {
    Alert.alert('Confirmar exclusão', 'Deseja excluir este usuário?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => setUsuarios(prev => prev.filter(u => u.id !== id)) },
    ]);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScreenHeader title="CRUD Usuários" subtitle={`${usuarios.length} usuários cadastrados`} />
      <FlatList
        data={usuarios}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: Spacing.md, paddingBottom: 40 }}
        ListHeaderComponent={
          <Button label="+ Novo Usuário" onPress={() => Alert.alert('Novo usuário', 'Abriria formulário de cadastro')} style={{ marginBottom: Spacing.md }} />
        }
        renderItem={({ item }) => (
          <Card style={{ marginBottom: Spacing.sm }}>
            <View style={styles.userRow}>
              <View style={[styles.avatar, { backgroundColor: (Colors.roles as any)[item.perfil] + '22' }]}>
                <Text style={[styles.avatarText, { color: (Colors.roles as any)[item.perfil] }]}>{item.nome[0]}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <Text style={styles.userName}>{item.nome}</Text>
                  <View style={[styles.statusDot, { backgroundColor: item.ativo ? Colors.green : Colors.red }]} />
                </View>
                <Text style={styles.userEmail}>{item.email}</Text>
                <View style={{ flexDirection: 'row', gap: 8, marginTop: 4, alignItems: 'center' }}>
                  <RoleBadge role={item.perfil} />
                  <Text style={styles.userCidade}>{item.cidade}</Text>
                </View>
              </View>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: Colors.accent + '22' }]} onPress={() => Alert.alert('Editar', 'Abriria formulário de edição')}>
                <Ionicons name="pencil-outline" size={14} color={Colors.accent} />
                <Text style={[styles.actionText, { color: Colors.accent }]}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: Colors.blue + '22' }]} onPress={() => toggleAtivo(item.id)}>
                <Ionicons name={item.ativo ? 'pause-outline' : 'play-outline'} size={14} color={Colors.blue} />
                <Text style={[styles.actionText, { color: Colors.blue }]}>{item.ativo ? 'Desativar' : 'Ativar'}</Text>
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
  userRow: { flexDirection: 'row', gap: 12, marginBottom: Spacing.sm },
  avatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: FontSize.lg, fontWeight: '800' },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  userName: { color: Colors.text, fontSize: FontSize.md, fontWeight: '700' },
  userEmail: { color: Colors.textMuted, fontSize: FontSize.xs, marginTop: 1 },
  userCidade: { color: Colors.textDim, fontSize: FontSize.xs },
  actions: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 6, borderRadius: Radius.sm },
  actionText: { fontSize: FontSize.xs, fontWeight: '700' },
});
