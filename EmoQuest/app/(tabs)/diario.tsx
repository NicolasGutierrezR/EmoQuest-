import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGameStore } from '../../store/useGameStore';
import { useStreak } from '../../hooks/useStreak';
import { EmojiSelector } from '../../components/EmojiSelector';
import { Colors } from '../../constants/colors';
import type { RegistroDiario } from '../../types';

const ETIQUETAS_DISPONIBLES = [
  'estrés', 'alegría', 'frustración', 'ansiedad', 'calma', 'motivación',
];

// El diario emocional fortalece la conciencia emocional (Bisquerra, Nivel 1 SEL)
export default function DiarioScreen() {
  const registrarDiario = useGameStore((s) => s.registrarDiario);
  const registrosDiarios = useGameStore((s) => s.registrosDiarios);
  const { rachaActual, puedeRegistrarHoy } = useStreak();

  const [emojiSeleccionado, setEmojiSeleccionado] = useState('😊');
  const [nota, setNota] = useState('');
  const [etiquetasSeleccionadas, setEtiquetasSeleccionadas] = useState<string[]>([]);
  const [guardado, setGuardado] = useState(false);

  const hoy = new Date();
  const fechaFormateada = hoy.toLocaleDateString('es-CO', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const toggleEtiqueta = (etiqueta: string) => {
    setEtiquetasSeleccionadas((prev) =>
      prev.includes(etiqueta)
        ? prev.filter((e) => e !== etiqueta)
        : [...prev, etiqueta]
    );
  };

  const handleGuardar = () => {
    if (!puedeRegistrarHoy) {
      Alert.alert('Ya registraste hoy', 'Solo puedes hacer un registro por día. ¡Vuelve mañana!');
      return;
    }
    registrarDiario(emojiSeleccionado, nota, etiquetasSeleccionadas);
    setGuardado(true);
    setNota('');
    setEtiquetasSeleccionadas([]);
  };

  // Últimos 7 días del historial
  const ultimos7Dias: RegistroDiario[] = [...registrosDiarios]
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
    .slice(0, 7);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Encabezado */}
        <View style={styles.encabezado}>
          <Text style={styles.titulo}>Diario emocional</Text>
          <View style={styles.rachaBadge}>
            <Text style={styles.rachaTexto}>🔥 {rachaActual} días</Text>
          </View>
        </View>

        <Text style={styles.fecha}>{fechaFormateada}</Text>

        {/* Formulario de registro */}
        {!puedeRegistrarHoy && !guardado ? (
          <View style={styles.yaRegistradoCard}>
            <Text style={styles.yaRegistradoEmoji}>✅</Text>
            <Text style={styles.yaRegistradoTexto}>Ya registraste tus emociones hoy. ¡Vuelve mañana!</Text>
          </View>
        ) : guardado ? (
          <View style={[styles.yaRegistradoCard, { borderColor: Colors.green }]}>
            <Text style={styles.yaRegistradoEmoji}>🎉</Text>
            <Text style={[styles.yaRegistradoTexto, { color: Colors.green }]}>
              ¡Registro guardado! +20 XP
            </Text>
          </View>
        ) : (
          <View style={styles.formulario}>
            <Text style={styles.pregunta}>¿Cómo te sientes hoy?</Text>
            <EmojiSelector
              onSelect={setEmojiSeleccionado}
              seleccionado={emojiSeleccionado}
            />

            <Text style={[styles.pregunta, { marginTop: 16 }]}>
              ¿Qué está pasando? (opcional)
            </Text>
            <TextInput
              style={styles.textInput}
              placeholder="Escribe una nota libre sobre tu día emocional..."
              placeholderTextColor={Colors.textTertiary}
              multiline
              numberOfLines={4}
              value={nota}
              onChangeText={setNota}
              textAlignVertical="top"
            />

            <Text style={[styles.pregunta, { marginTop: 16 }]}>Etiquetas</Text>
            <View style={styles.etiquetasContenedor}>
              {ETIQUETAS_DISPONIBLES.map((etiqueta) => (
                <TouchableOpacity
                  key={etiqueta}
                  style={[
                    styles.etiqueta,
                    etiquetasSeleccionadas.includes(etiqueta) && styles.etiquetaActiva,
                  ]}
                  onPress={() => toggleEtiqueta(etiqueta)}
                >
                  <Text
                    style={[
                      styles.etiquetaTexto,
                      etiquetasSeleccionadas.includes(etiqueta) && styles.etiquetaTextoActivo,
                    ]}
                  >
                    {etiqueta}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={styles.botonGuardar} onPress={handleGuardar}>
              <Text style={styles.botonTexto}>Guardar registro (+20 XP)</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Historial */}
        {ultimos7Dias.length > 0 && (
          <View style={styles.historialSeccion}>
            <Text style={styles.historialTitulo}>Últimos 7 días</Text>
            {ultimos7Dias.map((registro) => (
              <View key={registro.fecha} style={styles.historialItem}>
                <Text style={styles.historialEmoji}>{registro.emojiSeleccionado}</Text>
                <View style={styles.historialInfo}>
                  <Text style={styles.historialFecha}>
                    {new Date(registro.fecha + 'T12:00:00').toLocaleDateString('es-CO', {
                      weekday: 'short',
                      day: 'numeric',
                      month: 'short',
                    })}
                  </Text>
                  {registro.nota ? (
                    <Text style={styles.historialNota} numberOfLines={1}>
                      {registro.nota}
                    </Text>
                  ) : null}
                  {registro.etiquetas.length > 0 && (
                    <Text style={styles.historialEtiquetas}>
                      {registro.etiquetas.join(' · ')}
                    </Text>
                  )}
                </View>
                <Text style={styles.historialXP}>+{registro.xpOtorgado} XP</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    padding: 20,
    paddingBottom: 40,
  },
  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  rachaBadge: {
    backgroundColor: Colors.amberLight,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  rachaTexto: {
    color: Colors.amber,
    fontWeight: '700',
    fontSize: 13,
  },
  fecha: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 20,
    textTransform: 'capitalize',
  },
  yaRegistradoCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.primary,
    marginBottom: 20,
  },
  yaRegistradoEmoji: {
    fontSize: 36,
    marginBottom: 8,
  },
  yaRegistradoTexto: {
    fontSize: 15,
    color: Colors.primary,
    fontWeight: '600',
    textAlign: 'center',
  },
  formulario: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
  },
  pregunta: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: Colors.textPrimary,
    minHeight: 90,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  etiquetasContenedor: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  etiqueta: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  etiquetaActiva: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  etiquetaTexto: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  etiquetaTextoActivo: {
    color: Colors.primary,
    fontWeight: '600',
  },
  botonGuardar: {
    marginTop: 20,
    backgroundColor: Colors.primary,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  botonTexto: {
    color: Colors.surface,
    fontWeight: '700',
    fontSize: 16,
  },
  historialSeccion: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 16,
  },
  historialTitulo: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  historialItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  historialEmoji: {
    fontSize: 26,
    marginRight: 12,
  },
  historialInfo: {
    flex: 1,
  },
  historialFecha: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textPrimary,
    textTransform: 'capitalize',
  },
  historialNota: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  historialEtiquetas: {
    fontSize: 11,
    color: Colors.textTertiary,
    marginTop: 2,
  },
  historialXP: {
    fontSize: 12,
    color: Colors.green,
    fontWeight: '700',
  },
});
