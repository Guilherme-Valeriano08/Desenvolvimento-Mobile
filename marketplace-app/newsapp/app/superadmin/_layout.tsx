import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';

export default function SuperAdminLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarStyle: { backgroundColor: Colors.bgCard, borderTopColor: Colors.border },
      tabBarActiveTintColor: Colors.roles.superadmin,
      tabBarInactiveTintColor: Colors.textDim,
    }}>
      <Tabs.Screen name="index" options={{ title: 'Dashboard', tabBarIcon: ({ color, size }) => <Ionicons name="speedometer-outline" size={size} color={color} /> }} />
      <Tabs.Screen name="noticias" options={{ title: 'Notícias', tabBarIcon: ({ color, size }) => <Ionicons name="newspaper-outline" size={size} color={color} /> }} />
      <Tabs.Screen name="usuarios" options={{ title: 'Usuários', tabBarIcon: ({ color, size }) => <Ionicons name="people-outline" size={size} color={color} /> }} />
      <Tabs.Screen name="comentarios" options={{ title: 'Comentários', tabBarIcon: ({ color, size }) => <Ionicons name="chatbubbles-outline" size={size} color={color} /> }} />
      <Tabs.Screen name="config" options={{ title: 'Config', tabBarIcon: ({ color, size }) => <Ionicons name="settings-outline" size={size} color={color} /> }} />
    </Tabs>
  );
}
