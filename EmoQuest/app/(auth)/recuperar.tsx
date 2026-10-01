import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAuth, traducirErrorAuth } from '../../context/AuthContext';
import { Colors } from '../../constants/colors';

export default function RecuperarScreen() {
  const { recuperarClave } = useAuth();
  const [correo, setCorreo] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [enviado, setEnviado] = useState(false);

  const handleEnviar = async () => {
    if (!correo.trim()) {
      setError('Ingresa tu correo electrónico.');
      return;
    }
    setError(null);
    setCargando(true);
    try {
      await recuperarClave(correo);
      setEnviado(true);
    } catch (e) {
      setError(traducirErrorAuth(e));
    } finally {
      setCargando(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.contenido}>
        {enviado ? (
          <View style={styles.card}>
            <Text style={styles.emoji}>📬</Text>
            <Text style={styles.exitoTitulo}>Correo enviado</Text>
            <Text style={styles.exitoTexto}>
              Revisa tu bandeja de entrada ({correo.trim()}) y sigue el enlace para crear una
              nueva contraseña.
            </Text>
            <TouchableOpacity style={styles.boton} onPress={() => router.back()}>
              <Text style={styles.botonTexto}>Volver a iniciar sesión</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.card}>
            <Text style={styles.titulo}>¿Olvidaste tu contraseña?</Text>
            <Text style={styles.subtitulo}>
              Te enviaremos un correo con instrucciones para restablecerla.
            </Text>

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

            {error && <Text style={styles.error}>{error}</Text>}

            <TouchableOpacity
              style={[styles.boton, cargando && styles.botonDeshabilitado]}
              onPress={handleEnviar}
              disabled={cargando}
            >
              {cargando ? (
                <ActivityIndicator color={Colors.textInverse} />
              ) : (
                <Text style={styles.botonTexto}>Enviar enlace</Text>
              )}
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  contenido: { flex: 1, padding: 24, justifyContent: 'center' },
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
  titulo: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary, marginBottom: 6 },
  subtitulo: { fontSize: 13, color: Colors.textTertiary, marginBottom: 18, lineHeight: 18 },
  label: { fontSize: 13, fontWeight: '600', color: Colors.textSecondary, marginBottom: 6 },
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
    marginTop: 20,
  },
  botonDeshabilitado: { opacity: 0.7 },
  botonTexto: { color: Colors.textInverse, fontWeight: '800', fontSize: 16 },
  emoji: { fontSize: 44, textAlign: 'center', marginBottom: 10 },
  exitoTitulo: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary, textAlign: 'center', marginBottom: 8 },
  exitoTexto: { fontSize: 14, color: Colors.textTertiary, textAlign: 'center', lineHeight: 20 },
});
