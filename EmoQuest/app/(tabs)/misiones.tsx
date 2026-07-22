import React from 'react';
import {
  View,
  Text,
  SectionList,
  StyleSheet,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGameStore } from '../../store/useGameStore';
import { MisionCard } from '../../components/MisionCard';
import { misiones } from '../../data/misiones';
import { Colors, ColorPorCompetencia } from '../../constants/colors';
import type { Mision, CompetenciaSEL } from '../../types';

interface SeccionMisiones {
  title: string;
  nivel: number;
  data: Mision[];
}

// SDT: la estructura por niveles permite al usuario elegir su nivel de desafio
export default function MisionesScreen() {
  const router = useRouter();
  const nivel = useGameStore((s) => s.nivel);
  const misionesCompletadas = useGameStore((s) => s.misionesCompletadas);
  const [refrescando, setRefrescando] = React.useState(false);
  const [filtroCompetencia, setFiltroCompetencia] = React.useState<string | null>(null);

  const secciones: SeccionMisiones[] = [1, 2, 3, 4, 5].map((n) => ({
    title: `Nivel ${n}`,
    nivel: n,
    data: misiones.filter((m) =>
      m.nivel === n && (!filtroCompetencia || m.competencia === filtroCompetencia)
    ),
  }));

  const handleRefresh = () => {
    setRefrescando(true);
    setTimeout(() => setRefrescando(false), 600);
  };

  const competencias: (CompetenciaSEL | null)[] = [
    null,
    'conciencia_emocional',
    'regulacion_emocional',
    'autonomia_emocional',
    'competencia_social',
    'bienestar',
  ];

  const competenciaLabels: Record<string, string> = {
    conciencia_emocional: '🔍',
    regulacion_emocional: '🌊',
    autonomia_emocional: '⚓',
    competencia_social: '🌉',
    bienestar: '🏛️',
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.encabezado}>
        <Text style={styles.titulo}>Misiones</Text>
        <View style={styles.nivelBadge}>
          <Text style={styles.nivelTexto}>Nv. {nivel}</Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtrosContenedor}
        style={styles.filtrosScroll}
      >
        {competencias.map((comp) => (
          <TouchableOpacity
            key={comp || 'todos'}
            onPress={() => setFiltroCompetencia(comp)}
            style={[
              styles.filtroPill,
              filtroCompetencia === comp && styles.filtroPillActivo,
            ]}
          >
            <Text style={[styles.filtroPillTexto, filtroCompetencia === comp && styles.filtroPillTextoActivo]}>
              {comp === null ? 'Todas' : competenciaLabels[comp]}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <SectionList
        sections={secciones}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refrescando}
            onRefresh={handleRefresh}
            tintColor={Colors.primary}
            colors={[Colors.primary]}
          />
        }
        renderSectionHeader={({ section }) => {
          const bloqueada = section.nivel > nivel;
          return (
            <View style={styles.seccionEncabezado}>
              <View style={[styles.seccionPill, bloqueada && styles.seccionPillBloqueada]}>
                <Text style={[styles.seccionTitulo, bloqueada && styles.seccionTituloBloqueado]}>
                  {section.title} {bloqueada ? '🔒' : ''}
                </Text>
              </View>
              {bloqueada && (
                <Text style={styles.bloqueadoTexto}>
                  Completa el nivel {section.nivel - 1} para desbloquear
                </Text>
              )}
            </View>
          );
        }}
        renderItem={({ item, section }) => {
          const bloqueada = section.nivel > nivel;
          const completada = misionesCompletadas.includes(item.id);

          if (bloqueada) {
            return (
              <View style={styles.misionBloqueada}>
                <Text style={styles.candado}>🔒</Text>
                <View style={styles.misionBloqueadaTexto}>
                  <Text style={styles.misionBloqueadaTitulo}>{item.titulo}</Text>
                  <Text style={styles.misionBloqueadaDesc}>{item.descripcion}</Text>
                </View>
              </View>
            );
          }

          return (
            <MisionCard
              mision={item}
              completada={completada}
              onPress={() => router.push(`/mision/${item.id}`)}
            />
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  encabezado: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 10,
  },
  titulo: { fontSize: 28, fontWeight: '800', color: Colors.textPrimary, letterSpacing: -0.5 },
  nivelBadge: {
    backgroundColor: Colors.primary,
    borderRadius: 100,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  nivelTexto: { color: Colors.surface, fontWeight: '700', fontSize: 13 },
  lista: { paddingBottom: 110 },
  seccionEncabezado: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
  },
  seccionPill: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.primaryMuted,
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 5,
    marginBottom: 4,
  },
  seccionPillBloqueada: { backgroundColor: Colors.border },
  seccionTitulo: { fontSize: 14, fontWeight: '700', color: Colors.primary },
  seccionTituloBloqueado: { color: Colors.textTertiary },
  bloqueadoTexto: { fontSize: 12, color: Colors.textTertiary, marginTop: 2, marginLeft: 4 },
  misionBloqueada: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 16,
    marginVertical: 6,
    marginHorizontal: 16,
    opacity: 0.45,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderStyle: 'dashed',
  },
  candado: { fontSize: 22, marginRight: 12 },
  misionBloqueadaTexto: { flex: 1 },
  misionBloqueadaTitulo: { fontSize: 15, fontWeight: '600', color: Colors.textTertiary },
  misionBloqueadaDesc: { fontSize: 12, color: Colors.textTertiary, marginTop: 2 },
  filtrosScroll: { maxHeight: 50 },
  filtrosContenedor: { paddingHorizontal: 16, gap: 8, paddingVertical: 12 },
  filtroPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 100,
    backgroundColor: Colors.primaryMuted,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  filtroPillActivo: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filtroPillTexto: { fontSize: 13, fontWeight: '600', color: Colors.primary },
  filtroPillTextoActivo: { color: Colors.surface },
});
