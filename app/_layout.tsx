import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';

/**
 * Layout raíz de EmoQuest
 * Configura los providers globales y el navegador de pila
 */
export default function RootLayout() {
  const actualizarRacha = useGameStore((s) => s.actualizarRacha);

  // Actualizar la racha al abrir la app para detectar si se rompió
  useEffect(() => {
    actualizarRacha();
  }, [actualizarRacha]);

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#f8f8fc' },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="mision/[id]"
          options={{
            headerShown: true,
            title: 'Misión',
            headerStyle: { backgroundColor: '#f8f8fc' },
            headerTintColor: '#7C6FE0',
            headerTitleStyle: { fontWeight: '700' },
          }}
        />
        <Stack.Screen
          name="feedback"
          options={{
            headerShown: false,
            presentation: 'modal',
          }}
        />
      </Stack>
    </>
  );
}
