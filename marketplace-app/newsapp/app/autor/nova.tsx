import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Alert, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';
import { TAGS_MOCK, UFS_MOCK, CIDADES_MOCK } from '@/constants/mockData';
import { ScreenHeader, Input, Button } from '@/components/shared';

export default function NovaNoticiaScreen() {
  const router = useRouter();
  const [titulo, setTitulo] = useState('');
  const [resumo, setResumo] = useState('');
  const [conteudo, setConteudo] = useState('');
  const [tag, setTag] = useState('');
  const [uf, setUf] = useState('');

  const handleSalvar = () => {
    if (!titulo || !conteudo) { Alert.alert('Campos obrigatórios', 'Título e conteúdo são necessários.'); return; }
    Alert.alert('Notícia salva!', 'Sua notícia foi salva como rascunho.', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScreenHeader title="Nova Notícia" subtitle="Crie um novo conteúdo" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={{ padding: Spacing.md, paddingBottom: 60 }} keyboardShouldPersistTaps="handled">
        <Input label="Título *" icon="pencil-outline" placeholder="Título da notícia" value={titulo} onChangeText={setTitulo} />
        <Input label="Resumo" icon="document-text-outline" placeholder="Breve resumo da notícia" value={resumo} onChangeText={setResumo} />

        <Text style={styles.label}>Conteúdo *</Text>
        <View style={styles.textareaWrapper}>
          <View style={styles.textarea} onStartShouldSetResponder={() => true}>
            <Input placeholder="Escreva o conteúdo completo da notícia..." value={conteudo} onChangeText={setConteudo} multiline style={{ minHeight: 120 }} />
          </View>
        </View>

        <Text style={styles.label}>Tag / Categoria</Text>
        <View style={styles.chips}>
          {TAGS_MOCK.map(t => (
            <TouchableOpacity key={t} style={[styles.chip, tag === t && styles.chipActive]} onPress={() => setTag(t)}>
              <Text style={[styles.chipText, tag === t && { color: Colors.bg }]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>UF</Text>
        <View style={styles.chips}>
          {['SP', 'RJ', 'MG', 'RS', 'PR', 'BA', 'GO', 'CE'].map(u => (
            <TouchableOpacity key={u} style={[styles.chip, uf === u && styles.chipActive]} onPress={() => setUf(u)}>
              <Text style={[styles.chipText, uf === u && { color: Colors.bg }]}>{u}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.md }}>
          <Button label="Salvar Rascunho" onPress={handleSalvar} variant="secondary" style={{ flex: 1 }} icon="save-outline" />
          <Button label="Publicar" onPress={handleSalvar} style={{ flex: 1 }} icon="checkmark-circle-outline" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  label: { color: Colors.textMuted, fontSize: FontSize.sm, fontWeight: '600', marginBottom: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: Spacing.md },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: Radius.full, backgroundColor: Colors.bgCard, borderWidth: 1, borderColor: Colors.border },
  chipActive: { backgroundColor: Colors.accent, borderColor: Colors.accent },
  chipText: { color: Colors.text, fontSize: FontSize.sm, fontWeight: '600' },
  textareaWrapper: { marginBottom: Spacing.md },
  textarea: { backgroundColor: Colors.bgElevated, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, minHeight: 120 },
});
