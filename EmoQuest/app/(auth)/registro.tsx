import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAuth, traducirErrorAuth } from '../../context/AuthContext';
import { Colors } from '../../constants/colors';

export default function RegistroScreen() {
  const { registrarse } = useAuth();
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [clave, setClave] = useState('');
  const [confirmarClave, setConfirmarClave] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegistrarse = async () => {
    if (!nombre.trim() || !correo.trim() || !clave) {
      setError('Completa todos los campos.');
      return;
    }
    if (clave.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (clave !== confirmarClave) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    setError(null);
    setCargando(true);
    try {
      await registrarse(correo, clave, nombre);
      // La navegación a (tabs) la resuelve _layout.tsx automáticamente.
    } catch (e) {
      setError(traducirErrorAuth(e));
      setCargando(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <Text style={styles.titulo}>Crear cuenta</Text>
          <Text style={styles.subtitulo}>Empieza tu progreso socioemocional</Text>

          <View style={styles.card}>
            <Text style={styles.label}>Nombre</Text>
            <TextInput
              style={styles.input}
              value={nombre}
              onChangeText={setNombre}
              placeholder="Tu nombre de explorador"
              placeholderTextColor={Colors.textTertiary}
              maxLength={30}
            />

            <Text style={styles.label}>Correo electrónico</Text>
            <TextInput
              style={styles.input}
              value={correo}
              onChangeText={setCorreo}
              placeholder="tucorreo@ejemplo.com"
              placeholderTextColor={Colors.textTertiary}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
            />

            <Text style={styles.label}>Contraseña</Text>
            <TextInput
              style={styles.input}
              value={clave}
              onChangeText={setClave}
              placeholder="Mínimo 6 caracteres"
              placeholderTextColor={Colors.textTertiary}
              secureTextEntry
            />

            <Text style={styles.label}>Confirmar contraseña</Text>
            <TextInput
              style={styles.input}
              value={confirmarClave}
              onChangeText={setConfirmarClave}
              placeholder="••••••••"
              placeholderTextColor={Colors.textTertiary}
              secureTextEntry
            />

            {error && <Text style={styles.error}>{error}</Text>}

            <TouchableOpacity
              style={[styles.boton, cargando && styles.botonDeshabilitado]}
              onPress={handleRegistrarse}
              disabled={cargando}
            >
              {cargando ? (
                <ActivityIndicator color={Colors.textInverse} />
              ) : (
                <Text style={styles.botonTexto}>Crear cuenta</Text>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerTexto}>¿Ya tienes cuenta?</Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.footerLink}> Inicia sesión</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  scroll: { flexGrow: 1, padding: 24, justifyContent: 'center' },
  titulo: { fontSize: 26, fontWeight: '900', color: Colors.textPrimary, textAlign: 'center', letterSpacing: -0.5 },
  subtitulo: { fontSize: 14, color: Colors.textTertiary, textAlign: 'center', marginTop: 6, marginBottom: 24 },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: 22,
    elevation: 4,
    shadowColor: Colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  label: { fontSize: 13, fontWeight: '600', color: Colors.textSecondary, marginBottom: 6, marginTop: 14 },
  input: {
    backgroundColor: Colors.background,
    borderRadius: 16,
    padding: 14,
    fontSize: 15,
    color: Colors.textPrimary,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  error: { color: Colors.orangeDark, fontSize: 13, marginTop: 14, textAlign: 'center' },
  boton: {
    backgroundColor: Colors.primary,
    borderRadius: 100,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 22,
  },
  botonDeshabilitado: { opacity: 0.7 },
  botonTexto: { color: Colors.textInverse, fontWeight: '800', fontSize: 16 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  footerTexto: { color: Colors.textTertiary, fontSize: 14 },
  footerLink: { color: Colors.primary, fontWeight: '700', fontSize: 14 },
});
