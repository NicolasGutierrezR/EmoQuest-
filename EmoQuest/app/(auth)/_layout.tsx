import { Stack } from 'expo-router';
import { Colors } from '../../constants/colors';

export default function AuthLayout() {
  return (
    <Stack initialRouteName="login" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="registro" />
      <Stack.Screen
        name="recuperar"
        options={{
          headerShown: true,
          headerTitle: 'Recuperar contraseña',
          headerBackTitle: 'Volver',
          headerStyle: { backgroundColor: Colors.background },
          headerTintColor: Colors.primary,
          headerShadowVisible: false,
        }}
      />
    </Stack>
  );
}
