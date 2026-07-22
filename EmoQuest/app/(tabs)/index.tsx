import React, { useMemo } from 'react';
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
import { Colors, ColorPorCompetencia } from '../../constants/colors';

// Home: punto central de la experiencia gamificada (Octalysis CD2 + CD8)
export default function HomeScreen() {
  const router = useRouter();
  const nombreUsuario = useGameStore((s) => s.nombreUsuario);
  const nivel = useGameStore((s) => s.nivel);
  const misionesCompletadas = useGameStore((s) => s.misionesCompletadas);
  const { xpTotal, xpEnNivelActual, xpRangoNivel } = useXP();
  const { rachaActual, puedeRegistrarHoy } = useStreak();

  const misionDelDia = useMemo(
    () =>
      misiones.find(
        (m) => m.nivel === nivel && !misionesCompletadas.includes(m.id)
      ) ?? misiones.find((m) => !misionesCompletadas.includes(m.id)),
    [nivel, misionesCompletadas]
  );

  const hora = new Date().getHours();
  const saludo =
    hora < 12 ? 'Buenos días' : hora < 18 ? 'Buenas tardes' : 'Buenas noches';

  const misionColor = misionDelDia
    ? ColorPorCompetencia[misionDelDia.competencia]
    : Colors.primary;
  const misionXPMax = misionDelDia
    ? Math.max(...misionDelDia.opciones.map((o) => o.xpOtorgado))
    : 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/*  Encabezado  */}
        <View style={styles.encabezado}>
          <View>
            <Text style={styles.saludo}>{saludo},</Text>
            <Text style={styles.nombre}>{nombreUsuario} 👋</Text>
          </View>
          <AvatarCircle nivel={nivel} emoji="🧠" />
        </View>

        {/*  XP  */}
        <View style={styles.xpCard}>
          <XPBar
            xpActual={xpEnNivelActual}
            xpMaximo={xpRangoNivel}
            nivel={nivel}
          />
        </View>

        {/*  Misión del día  */}
        {misionDelDia ? (
          <TouchableOpacity
            style={styles.misionCard}
            onPress={() => router.push(`/mision/${misionDelDia.id}`)}
            activeOpacity={0.88}
          >
            <View style={[styles.misionHeader, { backgroundColor: misionColor }]}>
              <Text style={styles.misionHeaderLabel}>⚔️  MISIÓN DEL DÍA</Text>
              <View style={styles.misionXPBadge}>
                <Text style={styles.misionXPText}>+{misionXPMax} XP</Text>
              </View>
            </View>
            <View style={styles.misionBody}>
              <Text style={styles.misionTitulo}>{misionDelDia.titulo}</Text>
              <Text style={styles.misionDesc} numberOfLines={2}>
                {misionDelDia.descripcion}
              </Text>
              <View style={styles.misionPie}>
                <Text style={styles.misionNivel}>Nivel {misionDelDia.nivel}</Text>
                <Text style={[styles.misionCta, { color: misionColor }]}>
                  Empezar →
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ) : (
          <View style={styles.misionCard}>
            <View style={[styles.misionHeader, { backgroundColor: Colors.green }]}>
              <Text style={styles.misionHeaderLabel}>✅  MISIONES</Text>
            </View>
            <View style={styles.misionBody}>
              <Text style={styles.misionTitulo}>¡Todas completadas!</Text>
              <Text style={styles.misionDesc}>
                Has completado todas las misiones disponibles. ¡Increíble progreso!
              </Text>
            </View>
          </View>
        )}

        {/*  Diario emocional  */}
        <TouchableOpacity
          style={styles.diarioCard}
          onPress={() => router.push('/diario')}
          activeOpacity={0.88}
        >
          <Text style={styles.seccionLabel}>📔  DIARIO EMOCIONAL</Text>
          <View style={styles.diarioFila}>
            <View>
              <Text style={styles.rachaNum}>{rachaActual}</Text>
              <Text style={styles.rachaSub}>días de racha 🔥</Text>
            </View>
            <View
              style={[
                styles.diarioCTAPill,
                !puedeRegistrarHoy && styles.diarioCTAPillDone,
              ]}
            >
              <Text
                style={[
                  styles.diarioCTAText,
                  !puedeRegistrarHoy && { color: Colors.green },
                ]}
              >
                {puedeRegistrarHoy ? 'Registrar →' : ' Listo'}
              </Text>
            </View>
          </View>
        </TouchableOpacity>

        {/*    Estadísticas    */}
        <TouchableOpacity
          style={styles.statsCard}
          onPress={() => router.push('/perfil')}
          activeOpacity={0.88}
        >
          <Text style={styles.seccionLabel}>📊  TU PROGRESO</Text>
          <View style={styles.statsFila}>
            <View style={styles.statItem}>
              <Text style={styles.statNum}>{misionesCompletadas.length}</Text>
              <Text style={styles.statLabel}>Misiones</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statNum, { color: Colors.xpGold }]}>
                {xpTotal}
              </Text>
              <Text style={styles.statLabel}>XP total</Text>
            </View>
            <View style={styles.statDivider} />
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

const cardShadow = {
  elevation: 4,
  shadowColor: Colors.primaryDark,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 12,
} as const;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    padding: 20,
    paddingBottom: 110,
  },

  // Header
  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  saludo: {
    fontSize: 15,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  nombre: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },

  // XP card
  xpCard: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
    ...cardShadow,
  },

  // Mission card
  misionCard: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    marginBottom: 16,
    overflow: 'hidden',
    ...cardShadow,
  },
  misionHeader: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  misionHeaderLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.9)',
    letterSpacing: 1,
  },
  misionXPBadge: {
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderRadius: 100,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  misionXPText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
  },
  misionBody: {
    padding: 18,
  },
  misionTitulo: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  misionDesc: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: 14,
  },
  misionPie: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  misionNivel: {
    fontSize: 12,
    color: Colors.textTertiary,
    fontWeight: '600',
  },
  misionCta: {
    fontSize: 14,
    fontWeight: '700',
  },

  // Diary card
  diarioCard: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
    ...cardShadow,
  },
  seccionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textTertiary,
    letterSpacing: 1,
    marginBottom: 12,
  },
  diarioFila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rachaNum: {
    fontSize: 48,
    fontWeight: '900',
    color: Colors.textPrimary,
    lineHeight: 52,
    letterSpacing: -1,
  },
  rachaSub: {
    fontSize: 13,
    color: Colors.amber,
    fontWeight: '700',
    marginTop: 2,
  },
  diarioCTAPill: {
    backgroundColor: Colors.primary,
    borderRadius: 100,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  diarioCTAPillDone: {
    backgroundColor: Colors.greenLight,
    borderWidth: 1.5,
    borderColor: Colors.green,
  },
  diarioCTAText: {
    color: Colors.textInverse,
    fontWeight: '700',
    fontSize: 14,
  },

  // Stats card
  statsCard: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: 18,
    ...cardShadow,
  },
  statsFila: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
  },
  statNum: {
    fontSize: 32,
    fontWeight: '900',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textTertiary,
    fontWeight: '500',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.border,
  },
});
