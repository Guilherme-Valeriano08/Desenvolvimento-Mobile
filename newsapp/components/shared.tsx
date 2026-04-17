import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ActivityIndicator, ViewStyle, TextInput, TextInputProps,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, FontSize } from '@/constants/theme';

// ─── Button ───────────────────────────────────────────────────────────────────
interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: string;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}
export function Button({ label, onPress, variant = 'primary', size = 'md', icon, loading, disabled, style }: ButtonProps) {
  const bg = { primary: Colors.accent, secondary: Colors.bgElevated, ghost: 'transparent', danger: Colors.red }[variant];
  const color = { primary: Colors.bg, secondary: Colors.text, ghost: Colors.accent, danger: Colors.white }[variant];
  const paddingV = { sm: 8, md: 12, lg: 16 }[size];
  const fontSize = { sm: FontSize.sm, md: FontSize.md, lg: FontSize.lg }[size];
  return (
    <TouchableOpacity
      onPress={onPress} disabled={disabled || loading}
      style={[styles.btn, { backgroundColor: bg, paddingVertical: paddingV, opacity: disabled ? 0.5 : 1 },
        variant === 'ghost' && { borderWidth: 1, borderColor: Colors.accent },
        variant === 'secondary' && { borderWidth: 1, borderColor: Colors.border }, style]}
      activeOpacity={0.75}
    >
      {loading ? <ActivityIndicator color={color} size="small" /> : (
        <View style={styles.btnInner}>
          {icon && <Ionicons name={icon as any} size={fontSize + 2} color={color} style={{ marginRight: 6 }} />}
          <Text style={[styles.btnText, { color, fontSize }]}>{label}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
interface CardProps { children: React.ReactNode; style?: ViewStyle; onPress?: () => void; }
export function Card({ children, style, onPress }: CardProps) {
  if (onPress) return <TouchableOpacity style={[styles.card, style]} onPress={onPress} activeOpacity={0.8}>{children}</TouchableOpacity>;
  return <View style={[styles.card, style]}>{children}</View>;
}

// ─── TagBadge ─────────────────────────────────────────────────────────────────
export function TagBadge({ label, color = Colors.accent }: { label: string; color?: string }) {
  return (
    <View style={[styles.tag, { backgroundColor: color + '22', borderColor: color + '55' }]}>
      <Text style={[styles.tagText, { color }]}>{label}</Text>
    </View>
  );
}

// ─── ScreenHeader ─────────────────────────────────────────────────────────────
interface ScreenHeaderProps { title: string; subtitle?: string; rightAction?: { icon: string; onPress: () => void }; onBack?: () => void; }
export function ScreenHeader({ title, subtitle, rightAction, onBack }: ScreenHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        {onBack && <TouchableOpacity onPress={onBack} style={{ padding: 4, marginRight: 8 }}><Ionicons name="arrow-back" size={22} color={Colors.text} /></TouchableOpacity>}
        <View>
          <Text style={styles.headerTitle}>{title}</Text>
          {subtitle && <Text style={styles.headerSub}>{subtitle}</Text>}
        </View>
      </View>
      {rightAction && <TouchableOpacity onPress={rightAction.onPress} style={{ padding: 4 }}><Ionicons name={rightAction.icon as any} size={22} color={Colors.accent} /></TouchableOpacity>}
    </View>
  );
}

// ─── EmptyState ───────────────────────────────────────────────────────────────
export function EmptyState({ icon, title, subtitle }: { icon: string; title: string; subtitle?: string }) {
  return (
    <View style={styles.empty}>
      <Ionicons name={icon as any} size={48} color={Colors.textDim} />
      <Text style={styles.emptyTitle}>{title}</Text>
      {subtitle && <Text style={styles.emptySub}>{subtitle}</Text>}
    </View>
  );
}

// ─── RoleBadge ────────────────────────────────────────────────────────────────
const roleLabels: Record<string, string> = { autor: 'AUTOR', leitor: 'LEITOR', editor: 'EDITOR', superadmin: 'SUPER ADMIN', public: 'PÚBLICO' };
export function RoleBadge({ role }: { role: string }) {
  const color = (Colors.roles as any)[role] || Colors.textMuted;
  return (
    <View style={[styles.roleBadge, { backgroundColor: color + '22', borderColor: color + '44' }]}>
      <View style={[styles.roleDot, { backgroundColor: color }]} />
      <Text style={[styles.roleText, { color }]}>{roleLabels[role] || role.toUpperCase()}</Text>
    </View>
  );
}

// ─── Divider ──────────────────────────────────────────────────────────────────
export function Divider({ style }: { style?: ViewStyle }) {
  return <View style={[{ height: 1, backgroundColor: Colors.border, marginVertical: Spacing.md }, style]} />;
}

// ─── Input ────────────────────────────────────────────────────────────────────
interface InputProps extends TextInputProps { label?: string; icon?: string; }
export function Input({ label, icon, style, ...props }: InputProps) {
  return (
    <View style={{ marginBottom: Spacing.md }}>
      {label && <Text style={styles.inputLabel}>{label}</Text>}
      <View style={styles.inputRow}>
        {icon && <Ionicons name={icon as any} size={18} color={Colors.textMuted} style={{ marginRight: 8 }} />}
        <TextInput style={[styles.input, { flex: 1 }]} placeholderTextColor={Colors.textDim} {...props} />
      </View>
    </View>
  );
}

// ─── NoticiaCard ──────────────────────────────────────────────────────────────
import { Noticia } from '@/constants/mockData';
interface NoticiaCardProps { noticia: Noticia; onPress: () => void; showStatus?: boolean; }
export function NoticiaCard({ noticia, onPress, showStatus }: NoticiaCardProps) {
  return (
    <Card onPress={onPress} style={{ marginBottom: Spacing.sm }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
        <TagBadge label={noticia.tag} />
        {showStatus && (
          <View style={[styles.statusBadge, { backgroundColor: noticia.publicada ? Colors.green + '22' : Colors.red + '22' }]}>
            <Text style={{ color: noticia.publicada ? Colors.green : Colors.red, fontSize: FontSize.xs, fontWeight: '700' }}>
              {noticia.publicada ? '● PUBLICADA' : '○ RASCUNHO'}
            </Text>
          </View>
        )}
      </View>
      <Text style={styles.noticiaTitle} numberOfLines={2}>{noticia.titulo}</Text>
      <Text style={styles.noticiaResumo} numberOfLines={2}>{noticia.resumo}</Text>
      <View style={styles.noticiaFooter}>
        <Text style={styles.noticiaInfo}><Ionicons name="location-outline" size={12} color={Colors.textDim} /> {noticia.uf} · {noticia.cidade}</Text>
        <Text style={styles.noticiaInfo}>{noticia.data}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  btn: { borderRadius: Radius.md, paddingHorizontal: Spacing.lg, alignItems: 'center', justifyContent: 'center' },
  btnInner: { flexDirection: 'row', alignItems: 'center' },
  btnText: { fontWeight: '700', letterSpacing: 0.3 },
  card: { backgroundColor: Colors.bgCard, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  tag: { borderRadius: Radius.full, paddingHorizontal: Spacing.sm, paddingVertical: 3, borderWidth: 1, alignSelf: 'flex-start' },
  tagText: { fontSize: FontSize.xs, fontWeight: '600' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.md, paddingVertical: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border, backgroundColor: Colors.bg },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: { color: Colors.text, fontSize: FontSize.lg, fontWeight: '700' },
  headerSub: { color: Colors.textMuted, fontSize: FontSize.xs, marginTop: 1 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.xxl, gap: 12 },
  emptyTitle: { color: Colors.textMuted, fontSize: FontSize.lg, fontWeight: '600', textAlign: 'center' },
  emptySub: { color: Colors.textDim, fontSize: FontSize.sm, textAlign: 'center' },
  roleBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: Radius.full, paddingHorizontal: 10, paddingVertical: 4, borderWidth: 1, alignSelf: 'flex-start' },
  roleDot: { width: 6, height: 6, borderRadius: 3 },
  roleText: { fontSize: FontSize.xs, fontWeight: '700', letterSpacing: 0.8 },
  inputLabel: { color: Colors.textMuted, fontSize: FontSize.sm, fontWeight: '600', marginBottom: 6 },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.bgElevated, borderRadius: Radius.md, paddingHorizontal: Spacing.md, borderWidth: 1, borderColor: Colors.border },
  input: { color: Colors.text, fontSize: FontSize.md, paddingVertical: 12 },
  noticiaTitle: { color: Colors.text, fontSize: FontSize.md, fontWeight: '700', marginBottom: 4, lineHeight: 22 },
  noticiaResumo: { color: Colors.textMuted, fontSize: FontSize.sm, lineHeight: 20, marginBottom: 10 },
  noticiaFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  noticiaInfo: { color: Colors.textDim, fontSize: FontSize.xs },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radius.full },
});
