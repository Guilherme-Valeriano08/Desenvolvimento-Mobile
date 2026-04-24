import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';

export default function LeitorLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarStyle: { backgroundColor: Colors.bgCard, borderTopColor: Colors.border },
      tabBarActiveTintColor: Colors.roles.leitor,
      tabBarInactiveTintColor: Colors.textDim,
    }}>
      <Tabs.Screen name="index" options={{ title: 'Notícias', tabBarIcon: ({ color, size }) => <Ionicons name="newspaper-outline" size={size} color={color} /> }} />
      <Tabs.Screen name="perfil" options={{ title: 'Meu Perfil', tabBarIcon: ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} /> }} />
    </Tabs>
  );
}
