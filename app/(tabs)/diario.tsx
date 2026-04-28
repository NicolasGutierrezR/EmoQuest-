import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useGameStore } from '../../store/useGameStore';
import EmojiSelector from '../../components/EmojiSelector';
import { useStreak } from '../../hooks/useStreak';
import { Colors } from '../../constants/colors';

/**
 * Etiquetas rápidas para el diario emocional
 * Bisquerra: el etiquetado emocional facilita la conciencia y la comunicación de estados internos
 */
const ETIQUETAS_RAPIDAS = [
  'estrés',
  'alegría',
  'frustración',
  'ansiedad',
  'calma',
  'motivación',
  'tristeza',
  'entusiasmo',
];

/**
 * Pantalla del diario emocional
 * Permite registrar el estado emocional diario con emoji, nota y etiquetas
 * Bisquerra: el registro diario desarrolla la conciencia emocional sostenida en el tiempo
 */
export default function DiarioScreen() {
  const registrarDiario = useGameStore((s) => s.registrarDiario);
  const registrosDiarios = useGameStore((s) => s.registrosDiarios);
  const { rachaActual, puedeRegistrarHoy } = useStreak();

  const [emojiSeleccionado, setEmojiSeleccionado] = useState<string | null>(null);
  const [nota, setNota] = useState('');
  const [etiquetasSeleccionadas, setEtiquetasSeleccionadas] = useState<string[]>([]);

  const toggleEtiqueta = (etiqueta: string) => {
    setEtiquetasSeleccionadas((prev) =>
      prev.includes(etiqueta)
        ? prev.filter((e) => e !== etiqueta)
        : [...prev, etiqueta]
    );
  };

  const guardarRegistro = () => {
    if (!emojiSeleccionado) {
      Alert.alert('Selecciona un emoji', 'Elige cómo te sientes hoy antes de guardar.');
      return;
    }

    registrarDiario(emojiSeleccionado, nota, etiquetasSeleccionadas);
    setEmojiSeleccionado(null);
    setNota('');
    setEtiquetasSeleccionadas([]);
    Alert.alert('¡Registro guardado!', 'Ganaste 20 XP por registrar tu estado emocional. 🎉');
  };

  // Últimos 7 registros para el historial
  const ultimosRegistros = [...registrosDiarios]
    .reverse()
    .slice(0, 7);

  const fechaHoy = new Date().toLocaleDateString('es-CO', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <SafeAreaView style={styles.segura}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.contenido}
        showsVerticalScrollIndicator={false}
      >
        {/* Encabezado */}
        <View style={styles.encabezado}>
          <Text style={styles.titulo}>Diario emocional 📓</Text>
          <View style={styles.rachaContenedor}>
            <Text style={styles.rachaEmoji}>🔥</Text>
            <Text style={styles.rachaNumero}>{rachaActual}</Text>
            <Text style={styles.rachaTexto}> días</Text>
          </View>
        </View>

        {/* Fecha */}
        <Text style={styles.fecha}>{fechaHoy}</Text>

        {puedeRegistrarHoy ? (
          <>
            {/* Selector de emoji */}
            <View style={styles.seccion}>
              <Text style={styles.tituloSeccion}>¿Cómo te sientes hoy?</Text>
              <EmojiSelector
                onSelect={setEmojiSeleccionado}
                seleccionado={emojiSeleccionado}
              />
            </View>

            {/* Etiquetas rápidas */}
            <View style={styles.seccion}>
              <Text style={styles.tituloSeccion}>Etiquetas</Text>
              <View style={styles.etiquetasContenedor}>
                {ETIQUETAS_RAPIDAS.map((etiqueta) => (
                  <TouchableOpacity
                    key={etiqueta}
                    style={[
                      styles.etiqueta,
                      etiquetasSeleccionadas.includes(etiqueta) &&
                        styles.etiquetaSeleccionada,
                    ]}
                    onPress={() => toggleEtiqueta(etiqueta)}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.textoEtiqueta,
                        etiquetasSeleccionadas.includes(etiqueta) &&
                          styles.textoEtiquetaSeleccionada,
                      ]}
                    >
                      {etiqueta}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Nota libre */}
            <View style={styles.seccion}>
              <Text style={styles.tituloSeccion}>Nota libre (opcional)</Text>
              <TextInput
                style={styles.inputNota}
                multiline
                numberOfLines={4}
                placeholder="¿Qué pasó hoy? ¿Qué sentiste? ¿Qué aprendiste..."
                placeholderTextColor={Colors.textTertiary}
                value={nota}
                onChangeText={setNota}
                textAlignVertical="top"
              />
            </View>

            {/* Botón guardar */}
            <TouchableOpacity
              style={[
                styles.botonGuardar,
                !emojiSeleccionado && styles.botonDeshabilitado,
              ]}
              onPress={guardarRegistro}
              activeOpacity={0.8}
            >
              <Text style={styles.textoBoton}>Guardar registro (+20 XP)</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.yaRegistrado}>
            <Text style={styles.emojiYaRegistrado}>✅</Text>
            <Text style={styles.textoYaRegistrado}>
              Ya registraste tu estado emocional hoy.
            </Text>
            <Text style={styles.subtextoYaRegistrado}>
              Vuelve mañana para continuar tu racha de {rachaActual} días.
            </Text>
          </View>
        )}

        {/* Historial últimos 7 días */}
        {ultimosRegistros.length > 0 && (
          <View style={styles.seccion}>
            <Text style={styles.tituloSeccion}>Últimos registros 📅</Text>
            {ultimosRegistros.map((registro, idx) => (
              <View key={idx} style={styles.cardHistorial}>
                <Text style={styles.emojiHistorial}>{registro.emojiSeleccionado}</Text>
                <View style={styles.infoHistorial}>
                  <Text style={styles.fechaHistorial}>
                    {new Date(registro.fecha).toLocaleDateString('es-CO', {
                      weekday: 'short',
                      day: 'numeric',
                      month: 'short',
                    })}
                  </Text>
                  {registro.etiquetas.length > 0 && (
                    <Text style={styles.etiquetasHistorial}>
                      {registro.etiquetas.join(' · ')}
                    </Text>
                  )}
                  {registro.nota.length > 0 && (
                    <Text style={styles.notaHistorial} numberOfLines={1}>
                      {registro.nota}
                    </Text>
                  )}
                </View>
                <Text style={styles.xpHistorial}>+{registro.xpOtorgado} XP</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  segura: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  contenido: {
    padding: 20,
    paddingBottom: 40,
  },
  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  titulo: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  rachaContenedor: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff3d4',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  rachaEmoji: {
    fontSize: 18,
  },
  rachaNumero: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.orange,
    marginLeft: 4,
  },
  rachaTexto: {
    fontSize: 13,
    color: Colors.amber,
    fontWeight: '600',
  },
  fecha: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 20,
    textTransform: 'capitalize',
  },
  seccion: {
    marginBottom: 20,
  },
  tituloSeccion: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 10,
  },
  etiquetasContenedor: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  etiqueta: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  etiquetaSeleccionada: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  textoEtiqueta: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  textoEtiquetaSeleccionada: {
    color: Colors.primaryDark,
  },
  inputNota: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.border,
    padding: 14,
    fontSize: 14,
    color: Colors.textPrimary,
    minHeight: 100,
  },
  botonGuardar: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 8,
  },
  botonDeshabilitado: {
    opacity: 0.5,
  },
  textoBoton: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: '700',
  },
  yaRegistrado: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
    marginBottom: 20,
  },
  emojiYaRegistrado: {
    fontSize: 48,
    marginBottom: 12,
  },
  textoYaRegistrado: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 6,
    textAlign: 'center',
  },
  subtextoYaRegistrado: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  cardHistorial: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  emojiHistorial: {
    fontSize: 28,
    marginRight: 12,
  },
  infoHistorial: {
    flex: 1,
  },
  fechaHistorial: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
    textTransform: 'capitalize',
  },
  etiquetasHistorial: {
    fontSize: 11,
    color: Colors.primary,
    marginTop: 2,
  },
  notaHistorial: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  xpHistorial: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.green,
  },
});
