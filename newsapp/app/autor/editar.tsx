import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Alert, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';
import { NOTICIAS_MOCK, TAGS_MOCK } from '@/constants/mockData';
import { ScreenHeader, Input, Button, TagBadge } from '@/components/shared';

export default function EditarNoticiaScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const noticia = NOTICIAS_MOCK.find(n => n.id === id) || NOTICIAS_MOCK[0];

  const [titulo, setTitulo] = useState(noticia.titulo);
  const [resumo, setResumo] = useState(noticia.resumo);
  const [conteudo, setConteudo] = useState(noticia.conteudo);
  const [tag, setTag] = useState(noticia.tag);

  const handleSalvar = () => {
    Alert.alert('Salvo!', 'Notícia atualizada com sucesso.', [{ text: 'OK', onPress: () => router.back() }]);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScreenHeader title="Editar Notícia" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={{ padding: Spacing.md, paddingBottom: 60 }} keyboardShouldPersistTaps="handled">
        <View style={styles.statusBar}>
          <TagBadge label={noticia.publicada ? '● PUBLICADA' : '○ RASCUNHO'} color={noticia.publicada ? Colors.green : Colors.red} />
        </View>
        <Input label="Título" icon="pencil-outline" value={titulo} onChangeText={setTitulo} />
        <Input label="Resumo" icon="document-text-outline" value={resumo} onChangeText={setResumo} />
        <Input label="Conteúdo" value={conteudo} onChangeText={setConteudo} multiline style={{ minHeight: 120 }} />

        <Text style={styles.label}>Tag</Text>
        <View style={styles.chips}>
          {TAGS_MOCK.map(t => (
            <TouchableOpacity key={t} style={[styles.chip, tag === t && styles.chipActive]} onPress={() => setTag(t)}>
              <Text style={[styles.chipText, tag === t && { color: Colors.bg }]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Button label="Salvar Alterações" onPress={handleSalvar} icon="save-outline" style={{ marginTop: Spacing.md }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  statusBar: { marginBottom: Spacing.md },
  label: { color: Colors.textMuted, fontSize: FontSize.sm, fontWeight: '600', marginBottom: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: Spacing.md },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: Radius.full, backgroundColor: Colors.bgCard, borderWidth: 1, borderColor: Colors.border },
  chipActive: { backgroundColor: Colors.accent, borderColor: Colors.accent },
  chipText: { color: Colors.text, fontSize: FontSize.sm, fontWeight: '600' },
});
