import '../global.css';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="mision/[id]"
          options={{
            headerShown: true,
            headerTitle: 'Misión',
            headerBackTitle: 'Volver',
            headerStyle: { backgroundColor: '#f8f8fc' },
            headerTintColor: '#7C6FE0',
          }}
        />
        <Stack.Screen
          name="feedback"
          options={{
            headerShown: true,
            headerTitle: 'Resultado',
            headerBackTitle: 'Misiones',
            headerStyle: { backgroundColor: '#f8f8fc' },
            headerTintColor: '#7C6FE0',
          }}
        />
      </Stack>
    </SafeAreaProvider>
  );
}
