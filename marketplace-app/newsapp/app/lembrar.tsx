import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';
import { Button, Input, ScreenHeader } from '@/components/shared';

export default function LembrarScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');

  const handleRecuperar = () => {
    if (!email) { Alert.alert('Atenção', 'Informe seu email para recuperar a senha.'); return; }
    Alert.alert('Email enviado!', 'Verifique sua caixa de entrada para redefinir sua senha.', [
      { text: 'OK', onPress: () => router.replace('/login') },
    ]);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScreenHeader title="Recuperar Acesso" onBack={() => router.back()} />
      <View style={styles.container}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>🔑</Text>
          <Text style={styles.title}>Esqueceu sua senha?</Text>
          <Text style={styles.sub}>Informe seu email e enviaremos as instruções para criar uma nova senha.</Text>
        </View>
        <View style={styles.form}>
          <Input label="Email cadastrado" icon="mail-outline" placeholder="seu@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
          <Button label="Enviar instruções" onPress={handleRecuperar} icon="send-outline" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.md },
  iconBox: { alignItems: 'center', paddingVertical: Spacing.xl },
  icon: { fontSize: 48, marginBottom: Spacing.md },
  title: { color: Colors.text, fontSize: FontSize.xl, fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  sub: { color: Colors.textMuted, fontSize: FontSize.md, textAlign: 'center', lineHeight: 22 },
  form: { backgroundColor: Colors.bgCard, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border },
});
