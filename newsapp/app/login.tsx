import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';
import { useAuth, UserRole } from '@/context/AuthContext';
import { Button, Input } from '@/components/shared';

const SIMULAR_ROLES: { role: UserRole; label: string; desc: string; icon: string; color: string }[] = [
  { role: 'autor', label: 'Entrar como Autor', desc: 'Escreve e gerencia suas notícias', icon: 'create-outline', color: Colors.roles.autor },
  { role: 'leitor', label: 'Entrar como Leitor', desc: 'Lê notícias e comenta', icon: 'book-outline', color: Colors.roles.leitor },
  { role: 'superadmin', label: 'Entrar como Super Admin', desc: 'Acesso total ao sistema', icon: 'shield-checkmark-outline', color: Colors.roles.superadmin },
];

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleSimular = (role: UserRole) => {
    login(role);
    if (role === 'autor') router.replace('/autor' as any);
    else if (role === 'leitor') router.replace('/leitor' as any);
    else if (role === 'editor') router.replace('/editor' as any);
    else if (role === 'superadmin') router.replace('/superadmin' as any);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">

        {/* Header */}
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </TouchableOpacity>

        <View style={styles.topSection}>
          <Text style={styles.logo}>📰 NewsApp</Text>
          <Text style={styles.title}>Bem-vindo de volta</Text>
          <Text style={styles.subtitle}>Faça login para acessar o sistema</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Input label="Email" icon="mail-outline" placeholder="seu@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
          <Input label="Senha" icon="lock-closed-outline" placeholder="••••••••" value={senha} onChangeText={setSenha} secureTextEntry />
          <Button label="Entrar" onPress={() => handleSimular('leitor')} style={{ marginTop: 4 }} />
          <TouchableOpacity style={styles.lembrarLink} onPress={() => router.push('/lembrar')}>
            <Text style={styles.lembrarText}>Esqueceu a senha? <Text style={{ color: Colors.accent }}>Recuperar acesso</Text></Text>
          </TouchableOpacity>
        </View>

        {/* Divisor */}
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>SIMULAÇÃO DE PERFIL</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Botões de Simulação */}
        <View style={styles.simulacaoSection}>
          <Text style={styles.simulacaoInfo}>
            Para fins de demonstração, escolha um perfil para entrar diretamente:
          </Text>
          {SIMULAR_ROLES.map(({ role, label, desc, icon, color }) => (
            <TouchableOpacity key={role} style={[styles.simBtn, { borderColor: color + '44' }]} onPress={() => handleSimular(role)} activeOpacity={0.8}>
              <View style={[styles.simBtnIcon, { backgroundColor: color + '22' }]}>
                <Ionicons name={icon as any} size={24} color={color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.simBtnLabel, { color }]}>{label}</Text>
                <Text style={styles.simBtnDesc}>{desc}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={Colors.textDim} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Cadastro */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Não tem conta? </Text>
          <TouchableOpacity onPress={() => router.push('/cadastro')}>
            <Text style={styles.footerLink}>Cadastre-se aqui</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  container: { padding: Spacing.md, paddingBottom: 40 },
  backBtn: { padding: 4, alignSelf: 'flex-start', marginBottom: Spacing.md },
  topSection: { alignItems: 'center', marginBottom: Spacing.xl },
  logo: { fontSize: FontSize.xxl, fontWeight: '800', color: Colors.text, marginBottom: Spacing.md },
  title: { fontSize: FontSize.xl, fontWeight: '700', color: Colors.text },
  subtitle: { fontSize: FontSize.md, color: Colors.textMuted, marginTop: 4 },
  form: { backgroundColor: Colors.bgCard, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border, marginBottom: Spacing.lg },
  lembrarLink: { marginTop: Spacing.md, alignItems: 'center' },
  lembrarText: { color: Colors.textMuted, fontSize: FontSize.sm },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: Spacing.lg },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.border },
  dividerText: { color: Colors.textDim, fontSize: FontSize.xs, fontWeight: '700', letterSpacing: 1 },
  simulacaoSection: { gap: Spacing.sm, marginBottom: Spacing.xl },
  simulacaoInfo: { color: Colors.textMuted, fontSize: FontSize.sm, marginBottom: 4, lineHeight: 20 },
  simBtn: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, backgroundColor: Colors.bgCard, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1 },
  simBtnIcon: { width: 48, height: 48, borderRadius: Radius.md, alignItems: 'center', justifyContent: 'center' },
  simBtnLabel: { fontSize: FontSize.md, fontWeight: '700' },
  simBtnDesc: { color: Colors.textMuted, fontSize: FontSize.xs, marginTop: 2 },
  footer: { flexDirection: 'row', justifyContent: 'center' },
  footerText: { color: Colors.textMuted, fontSize: FontSize.sm },
  footerLink: { color: Colors.accent, fontSize: FontSize.sm, fontWeight: '700' },
});
