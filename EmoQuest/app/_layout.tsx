import '../global.css';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Colors } from '../constants/colors';
import { AuthProvider, useAuth } from '../context/AuthContext';

function RootNavigator() {
  const { usuario, cargando } = useAuth();

  // Mientras Firebase resuelve si hay sesión guardada, no mostramos nada todavía:
  // evita un parpadeo hacia login/registro antes de confirmar que sí hay sesión.
  if (cargando) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.background, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Stack.Protected: redirige automáticamente según si hay sesión activa */}
      <Stack.Protected guard={!!usuario}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="mision/[id]"
          options={{
            headerShown: true,
            headerTitle: 'Misión',
            headerBackTitle: 'Volver',
            headerStyle: { backgroundColor: Colors.background },
            headerTintColor: Colors.primary,
            headerShadowVisible: false,
          }}
        />
        <Stack.Screen
          name="feedback"
          options={{
            headerShown: true,
            headerTitle: 'Resultado',
            headerBackTitle: 'Misiones',
            headerStyle: { backgroundColor: Colors.background },
            headerTintColor: Colors.primary,
            headerShadowVisible: false,
          }}
        />
      </Stack.Protected>

      <Stack.Protected guard={!usuario}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
