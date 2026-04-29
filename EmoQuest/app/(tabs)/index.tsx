import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGameStore } from '../../store/useGameStore';
import { useXP } from '../../hooks/useXP';
import { useStreak } from '../../hooks/useStreak';
import { AvatarCircle } from '../../components/AvatarCircle';
import { XPBar } from '../../components/XPBar';
import { misiones } from '../../data/misiones';
import { Colors } from '../../constants/colors';

// Home: punto central de la experiencia gamificada (Octalysis CD2 + CD8)
export default function HomeScreen() {
  const router = useRouter();
  const nombreUsuario = useGameStore((s) => s.nombreUsuario);
  const nivel = useGameStore((s) => s.nivel);
  const misionesCompletadas = useGameStore((s) => s.misionesCompletadas);
  const { xpTotal, xpParaSiguienteNivel, progresoNivel, xpEnNivelActual, xpRangoNivel } = useXP();
  const { rachaActual, puedeRegistrarHoy } = useStreak();

  // Misión del día: primera misión del nivel actual no completada
  const misionDelDia = misiones.find(
    (m) => m.nivel === nivel && !misionesCompletadas.includes(m.id)
  ) ?? misiones.find((m) => !misionesCompletadas.includes(m.id));

  const hora = new Date().getHours();
  const saludo =
    hora < 12 ? 'Buenos días' : hora < 18 ? 'Buenas tardes' : 'Buenas noches';

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Encabezado */}
        <View style={styles.encabezado}>
          <View>
            <Text style={styles.saludo}>{saludo},</Text>
            <Text style={styles.nombre}>{nombreUsuario} 👋</Text>
          </View>
          <AvatarCircle nivel={nivel} emoji="🧠" />
        </View>

        {/* Barra de XP */}
        <View style={styles.tarjeta}>
          <XPBar
            xpActual={xpEnNivelActual}
            xpMaximo={xpRangoNivel}
            nivel={nivel}
          />
        </View>

        {/* Misión del día */}
        {misionDelDia ? (
          <TouchableOpacity
            style={[styles.tarjeta, styles.misionDia]}
            onPress={() => router.push(`/mision/${misionDelDia.id}`)}
            activeOpacity={0.85}
          >
            <Text style={styles.seccionLabel}>⚔️  Misión del día</Text>
            <Text style={styles.misionTitulo}>{misionDelDia.titulo}</Text>
            <Text style={styles.misionDesc} numberOfLines={2}>
              {misionDelDia.descripcion}
            </Text>
            <View style={styles.misionPie}>
              <Text style={styles.misionNivel}>Nivel {misionDelDia.nivel}</Text>
              <Text style={styles.misionXP}>
                Hasta {Math.max(...misionDelDia.opciones.map((o) => o.xpOtorgado))} XP →
              </Text>
            </View>
          </TouchableOpacity>
        ) : (
          <View style={[styles.tarjeta, styles.misionDia]}>
            <Text style={styles.seccionLabel}>⚔️  Misión del día</Text>
            <Text style={styles.misionTitulo}>¡Todas las misiones completadas!</Text>
            <Text style={styles.misionDesc}>Has completado todas las misiones disponibles. ¡Increíble progreso!</Text>
          </View>
        )}

        {/* Diario emocional */}
        <TouchableOpacity
          style={[styles.tarjeta, styles.diarioCard]}
          onPress={() => router.push('/diario')}
          activeOpacity={0.85}
        >
          <Text style={styles.seccionLabel}>📔  Diario emocional</Text>
          <View style={styles.rachaFila}>
            <Text style={styles.rachaTexto}>🔥 Racha actual</Text>
            <Text style={styles.rachaNúmero}>{rachaActual} días</Text>
          </View>
          {puedeRegistrarHoy ? (
            <Text style={styles.diarioAccion}>Registrar emoción de hoy →</Text>
          ) : (
            <Text style={[styles.diarioAccion, { color: Colors.green }]}>
              ✓ Ya registraste hoy
            </Text>
          )}
        </TouchableOpacity>

        {/* Card secundaria: estadísticas */}
        <TouchableOpacity
          style={[styles.tarjeta, styles.statsCard]}
          onPress={() => router.push('/perfil')}
          activeOpacity={0.85}
        >
          <Text style={styles.seccionLabel}>📊  Tu progreso</Text>
          <View style={styles.statsFila}>
            <View style={styles.statItem}>
              <Text style={styles.statNum}>{misionesCompletadas.length}</Text>
              <Text style={styles.statLabel}>Misiones</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNum}>{xpTotal}</Text>
              <Text style={styles.statLabel}>XP total</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNum}>{nivel}</Text>
              <Text style={styles.statLabel}>Nivel</Text>
            </View>
          </View>
        </TouchableOpacity>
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
    marginBottom: 20,
  },
  saludo: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  nombre: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  tarjeta: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
  },
  misionDia: {
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  seccionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  misionTitulo: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  misionDesc: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
    marginBottom: 12,
  },
  misionPie: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  misionNivel: {
    fontSize: 12,
    color: Colors.textTertiary,
  },
  misionXP: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '700',
  },
  diarioCard: {
    borderLeftWidth: 4,
    borderLeftColor: Colors.amber,
  },
  rachaFila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  rachaTexto: {
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  rachaNúmero: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.amber,
  },
  diarioAccion: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '600',
  },
  statsCard: {
    borderLeftWidth: 4,
    borderLeftColor: Colors.green,
  },
  statsFila: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
  },
  statItem: {
    alignItems: 'center',
  },
  statNum: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
});
