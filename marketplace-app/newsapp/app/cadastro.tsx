import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';
import { Button, Input, ScreenHeader } from '@/components/shared';

export default function CadastroScreen() {
  const router = useRouter();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [cidade, setCidade] = useState('');

  const handleCadastro = () => {
    if (!nome || !email || !senha) {
      Alert.alert('Campos obrigatórios', 'Preencha todos os campos para continuar.');
      return;
    }
    Alert.alert('Cadastro realizado!', 'Sua conta foi criada com sucesso. Faça login para continuar.', [
      { text: 'OK', onPress: () => router.replace('/login') },
    ]);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScreenHeader title="Criar Conta" subtitle="Cadastro de novo usuário" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.iconBox}>
          <Text style={styles.icon}>👤</Text>
          <Text style={styles.title}>Bem-vindo ao NewsApp</Text>
          <Text style={styles.sub}>Crie sua conta para comentar e interagir com as notícias</Text>
        </View>

        <View style={styles.form}>
          <Input label="Nome Completo" icon="person-outline" placeholder="Seu nome" value={nome} onChangeText={setNome} />
          <Input label="Email" icon="mail-outline" placeholder="seu@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
          <Input label="Senha" icon="lock-closed-outline" placeholder="Mínimo 6 caracteres" value={senha} onChangeText={setSenha} secureTextEntry />
          <Input label="Cidade (opcional)" icon="location-outline" placeholder="Sua cidade" value={cidade} onChangeText={setCidade} />
          <Button label="Criar Conta" onPress={handleCadastro} icon="checkmark-circle-outline" style={{ marginTop: Spacing.sm }} />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Já tem conta? </Text>
          <Text style={styles.footerLink} onPress={() => router.push('/login')}>Fazer login</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.md, paddingBottom: 40 },
  iconBox: { alignItems: 'center', paddingVertical: Spacing.xl },
  icon: { fontSize: 48, marginBottom: Spacing.md },
  title: { color: Colors.text, fontSize: FontSize.xl, fontWeight: '700', marginBottom: 6, textAlign: 'center' },
  sub: { color: Colors.textMuted, fontSize: FontSize.sm, textAlign: 'center', lineHeight: 20 },
  form: { backgroundColor: Colors.bgCard, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: Spacing.lg },
  footerText: { color: Colors.textMuted, fontSize: FontSize.sm },
  footerLink: { color: Colors.accent, fontSize: FontSize.sm, fontWeight: '700' },
});
