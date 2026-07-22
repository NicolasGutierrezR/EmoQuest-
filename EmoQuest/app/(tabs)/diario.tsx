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
import { EMOTION_TAGS } from '../../constants/game';
import type { RegistroDiario } from '../../types';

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
      prev.includes(etiqueta) ? prev.filter((e) => e !== etiqueta) : [...prev, etiqueta]
    );
  };

  const handleGuardar = () => {
    if (!puedeRegistrarHoy) {
      Alert.alert('Ya registraste hoy', 'Solo puedes hacer un registro por día. ¡Vuelve mañana!');
      return;
    }
    if (!emojiSeleccionado) {
      Alert.alert('Selecciona tu emoción', 'Necesitas elegir cómo te sientes para continuar.');
      return;
    }
    registrarDiario(emojiSeleccionado, nota, etiquetasSeleccionadas);
    setGuardado(true);
    setNota('');
    setEtiquetasSeleccionadas([]);
  };

  const ultimos7Dias: RegistroDiario[] = [...registrosDiarios]
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
    .slice(0, 7);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.encabezado}>
          <Text style={styles.titulo}>Diario</Text>
          <View style={styles.rachaBadge}>
            <Text style={styles.rachaTexto}>🔥 {rachaActual} días</Text>
          </View>
        </View>
        <Text style={styles.fecha}>{fechaFormateada}</Text>

        {/* Estado: ya registrado */}
        {!puedeRegistrarHoy && !guardado ? (
          <View style={[styles.estadoCard, styles.estadoCardDone]}>
            <Text style={styles.estadoEmoji}>✅</Text>
            <Text style={[styles.estadoTexto, { color: Colors.green }]}>
              Ya registraste tus emociones hoy. ¡Vuelve mañana!
            </Text>
          </View>
        ) : guardado ? (
          <View style={[styles.estadoCard, styles.estadoCardSaved]}>
            <Text style={styles.estadoEmoji}>🌟</Text>
            <Text style={[styles.estadoTexto, { color: Colors.primary }]}>
              ¡Registro guardado! +20 XP
            </Text>
          </View>
        ) : (
          <View style={styles.formulario}>
            <Text style={styles.pregunta}>¿Cómo te sientes hoy?</Text>
            <EmojiSelector onSelect={setEmojiSeleccionado} seleccionado={emojiSeleccionado} />

            <Text style={[styles.pregunta, { marginTop: 20 }]}>¿Qué está pasando? (opcional)</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Escribe una nota libre sobre tu dia emocional..."
              placeholderTextColor={Colors.textTertiary}
              multiline
              numberOfLines={4}
              value={nota}
              onChangeText={setNota}
              textAlignVertical="top"
            />

            <Text style={[styles.pregunta, { marginTop: 20 }]}>Etiquetas</Text>
            <View style={styles.etiquetasContenedor}>
              {EMOTION_TAGS.map((etiqueta) => (
                <TouchableOpacity
                  key={etiqueta}
                  style={[styles.etiqueta, etiquetasSeleccionadas.includes(etiqueta) && styles.etiquetaActiva]}
                  onPress={() => toggleEtiqueta(etiqueta)}
                >
                  <Text style={[styles.etiquetaTexto, etiquetasSeleccionadas.includes(etiqueta) && styles.etiquetaTextoActivo]}>
                    {etiqueta}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={styles.botonGuardar} onPress={handleGuardar}>
              <Text style={styles.botonTexto}>Guardar +20 XP</Text>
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
                    <Text style={styles.historialNota} numberOfLines={1}>{registro.nota}</Text>
                  ) : null}
                  {registro.etiquetas.length > 0 && (
                    <Text style={styles.historialEtiquetas}>{registro.etiquetas.join(' · ')}</Text>
                  )}
                </View>
                <View style={styles.historialXPBadge}>
                  <Text style={styles.historialXP}>+{registro.xpOtorgado}</Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const cardShadow = {
  elevation: 4,
  shadowColor: Colors.primaryDark,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.08,
  shadowRadius: 12,
} as const;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 20, paddingBottom: 110 },

  encabezado: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  titulo: { fontSize: 28, fontWeight: '800', color: Colors.textPrimary, letterSpacing: -0.5 },
  rachaBadge: {
    backgroundColor: Colors.amberLight,
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: 1.5,
    borderColor: Colors.amber,
  },
  rachaTexto: { color: Colors.amberDark, fontWeight: '700', fontSize: 13 },
  fecha: { fontSize: 13, color: Colors.textSecondary, marginBottom: 20, textTransform: 'capitalize' },

  estadoCard: {
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    ...cardShadow,
  },
  estadoCardDone: { backgroundColor: Colors.greenLight, borderColor: Colors.green },
  estadoCardSaved: { backgroundColor: Colors.primaryMuted, borderColor: Colors.primary },
  estadoEmoji: { fontSize: 40, marginBottom: 10 },
  estadoTexto: { fontSize: 15, fontWeight: '700', textAlign: 'center' },

  formulario: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
    ...cardShadow,
  },
  pregunta: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary, marginBottom: 12 },
  textInput: {
    backgroundColor: Colors.background,
    borderRadius: 16,
    padding: 14,
    fontSize: 14,
    color: Colors.textPrimary,
    minHeight: 96,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  etiquetasContenedor: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  etiqueta: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 100,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  etiquetaActiva: { borderColor: Colors.primary, backgroundColor: Colors.primaryMuted },
  etiquetaTexto: { fontSize: 13, color: Colors.textSecondary, fontWeight: '500' },
  etiquetaTextoActivo: { color: Colors.primary, fontWeight: '700' },
  botonGuardar: {
    marginTop: 20,
    backgroundColor: Colors.primary,
    borderRadius: 100,
    paddingVertical: 16,
    alignItems: 'center',
  },
  botonTexto: { color: Colors.textInverse, fontWeight: '800', fontSize: 16 },

  historialSeccion: { backgroundColor: Colors.surface, borderRadius: 24, padding: 20, ...cardShadow },
  historialTitulo: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: 14 },
  historialItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  historialEmoji: { fontSize: 28, marginRight: 14 },
  historialInfo: { flex: 1 },
  historialFecha: { fontSize: 13, fontWeight: '700', color: Colors.textPrimary, textTransform: 'capitalize' },
  historialNota: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  historialEtiquetas: { fontSize: 11, color: Colors.textTertiary, marginTop: 2 },
  historialXPBadge: {
    backgroundColor: Colors.greenLight,
    borderRadius: 100,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: Colors.green,
  },
  historialXP: { fontSize: 12, color: Colors.greenDark, fontWeight: '700' },
});
