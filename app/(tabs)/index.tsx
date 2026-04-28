import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useGameStore } from '../../store/useGameStore';
import { useXP } from '../../hooks/useXP';
import { useStreak } from '../../hooks/useStreak';
import AvatarCircle from '../../components/AvatarCircle';
import XPBar from '../../components/XPBar';
import { MISIONES } from '../../data/misiones';
import { Colors } from '../../constants/colors';

/**
 * Pantalla principal de EmoQuest
 * Muestra el estado actual del usuario, la misión del día y acceso al diario
 * Bisquerra: el punto de partida del aprendizaje emocional es la autoconciencia diaria
 */
export default function HomeScreen() {
  const router = useRouter();
  const nombreUsuario = useGameStore((s) => s.nombreUsuario);
  const nivel = useGameStore((s) => s.nivel);
  const xpTotal = useGameStore((s) => s.xpTotal);
  const misionesCompletadas = useGameStore((s) => s.misionesCompletadas);
  const { xpParaSiguienteNivel, xpEnNivelActual } = useXP();
  const { rachaActual, puedeRegistrarHoy } = useStreak();

  // Misión del día: primera misión no completada del nivel actual (o menor)
  const misionDelDia = MISIONES.find(
    (m) => m.nivel <= nivel && !misionesCompletadas.includes(m.id)
  );

  const xpMax = 200; // XP constante por nivel (Math.floor(xp/200)+1)
  const xpEnNivel = xpEnNivelActual;

  const hora = new Date().getHours();
  const saludo =
    hora < 12 ? '¡Buenos días' : hora < 18 ? '¡Buenas tardes' : '¡Buenas noches';

  return (
    <SafeAreaView style={styles.segura}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.contenido}
        showsVerticalScrollIndicator={false}
      >
        {/* Saludo personalizado */}
        <Text style={styles.saludo}>
          {saludo}, {nombreUsuario}! 👋
        </Text>
        <Text style={styles.subtitulo}>Continúa tu camino emocional</Text>

        {/* Avatar centrado con nivel */}
        <View style={styles.centrado}>
          <AvatarCircle nivel={nivel} emoji="🧭" />
        </View>

        {/* Barra de XP */}
        <View style={styles.seccion}>
          <XPBar
            xpActual={Math.max(0, xpEnNivel)}
            xpMaximo={xpMax}
            nivel={nivel}
          />
        </View>

        {/* Misión del día */}
        <View style={styles.seccion}>
          <Text style={styles.tituloSeccion}>Misión del día 🎯</Text>
          {misionDelDia ? (
            <TouchableOpacity
              style={styles.cardMision}
              onPress={() => router.push(`/mision/${misionDelDia.id}`)}
              activeOpacity={0.8}
            >
              <Text style={styles.cardTitulo}>{misionDelDia.titulo}</Text>
              <Text style={styles.cardDesc} numberOfLines={2}>
                {misionDelDia.descripcion}
              </Text>
              <View style={styles.cardPie}>
                <Text style={styles.cardNivel}>Nivel {misionDelDia.nivel}</Text>
                <Text style={styles.cardAccion}>Ir a la misión →</Text>
              </View>
            </TouchableOpacity>
          ) : (
            <View style={styles.cardVacia}>
              <Text style={styles.textoVacio}>
                🏆 ¡Completaste todas las misiones disponibles para tu nivel!
              </Text>
            </View>
          )}
        </View>

        {/* Diario emocional */}
        <View style={styles.seccion}>
          <Text style={styles.tituloSeccion}>Diario emocional 📓</Text>
          <TouchableOpacity
            style={styles.cardDiario}
            onPress={() => router.push('/(tabs)/diario')}
            activeOpacity={0.8}
          >
            <View style={styles.cardDiarioFila}>
              <View>
                <Text style={styles.cardTitulo}>
                  {puedeRegistrarHoy
                    ? '¿Cómo te sientes hoy?'
                    : '¡Ya registraste hoy!'}
                </Text>
                <Text style={styles.cardDesc}>
                  {puedeRegistrarHoy
                    ? 'Registra tu estado emocional y gana 20 XP'
                    : 'Vuelve mañana para tu próximo registro'}
                </Text>
              </View>
              <View style={styles.rachaContenedor}>
                <Text style={styles.rachaEmoji}>🔥</Text>
                <Text style={styles.rachaNumero}>{rachaActual}</Text>
                <Text style={styles.rachaTexto}>días</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Stats rápidos */}
        <View style={styles.seccion}>
          <Text style={styles.tituloSeccion}>Tu progreso 📊</Text>
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statNumero}>{misionesCompletadas.length}</Text>
              <Text style={styles.statEtiqueta}>Misiones</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumero}>{rachaActual}</Text>
              <Text style={styles.statEtiqueta}>Racha</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumero}>{xpTotal}</Text>
              <Text style={styles.statEtiqueta}>XP total</Text>
            </View>
          </View>
        </View>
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
  saludo: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  subtitulo: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 24,
  },
  centrado: {
    alignItems: 'center',
    marginBottom: 24,
  },
  seccion: {
    marginBottom: 20,
  },
  tituloSeccion: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 10,
  },
  cardMision: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  cardDiario: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1.5,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardDiarioFila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardVacia: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  textoVacio: {
    color: Colors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  cardTitulo: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
    flex: 1,
  },
  cardDesc: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
    flex: 1,
  },
  cardPie: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  cardNivel: {
    fontSize: 12,
    color: Colors.primaryDark,
    fontWeight: '600',
  },
  cardAccion: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '700',
  },
  rachaContenedor: {
    alignItems: 'center',
    marginLeft: 12,
  },
  rachaEmoji: {
    fontSize: 24,
  },
  rachaNumero: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.orange,
  },
  rachaTexto: {
    fontSize: 11,
    color: Colors.textTertiary,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statNumero: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.primary,
  },
  statEtiqueta: {
    fontSize: 11,
    color: Colors.textTertiary,
    marginTop: 2,
  },
});
