import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from '@/context/AuthContext';
import { Colors } from '@/constants/theme';

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="light" backgroundColor={Colors.bg} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.bg } }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="cadastro" />
        <Stack.Screen name="lembrar" />
        <Stack.Screen name="busca-uf" />
        <Stack.Screen name="busca-tag" />
        <Stack.Screen name="noticia/[id]" />
        <Stack.Screen name="autor" />
        <Stack.Screen name="leitor" />
        <Stack.Screen name="editor" />
        <Stack.Screen name="superadmin" />
      </Stack>
    </AuthProvider>
  );
}
