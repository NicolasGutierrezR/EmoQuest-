import React from 'react';
import {
  View,
  Text,
  SectionList,
  StyleSheet,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGameStore } from '../../store/useGameStore';
import { MisionCard } from '../../components/MisionCard';
import { misiones } from '../../data/misiones';
import { Colors, ColorPorCompetencia } from '../../constants/colors';
import { COMPETENCIA_EMOJIS, COMPETENCIAS_LIST } from '../../constants/game';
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
  const [menuAbierto, setMenuAbierto] = React.useState(false);
  const [, setActualizacion] = React.useState(0);

  useFocusEffect(
    React.useCallback(() => {
      setActualizacion((prev) => prev + 1);
    }, [])
  );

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

  const totalMisionesFiltradasDisponibles = secciones.reduce((sum, s) => sum + s.data.length, 0);

  const competenciasDisponibles = [null, ...COMPETENCIAS_LIST] as const;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.encabezado}>
        <Text style={styles.titulo}>Misiones</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity
            onPress={() => setMenuAbierto(true)}
            style={styles.btnFiltro}
          >
            <Text style={styles.iconoFiltro}>☰</Text>
          </TouchableOpacity>
          <View style={styles.nivelBadge}>
            <Text style={styles.nivelTexto}>Nv. {nivel}</Text>
          </View>
        </View>
      </View>

      <Modal
        visible={menuAbierto}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuAbierto(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContenido}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitulo}>Filtrar por competencia</Text>
              <TouchableOpacity onPress={() => setMenuAbierto(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalScroll}>
              {competenciasDisponibles.map((comp) => (
                <TouchableOpacity
                  key={comp || 'todos'}
                  onPress={() => {
                    setFiltroCompetencia(comp);
                    setMenuAbierto(false);
                  }}
                  style={[
                    styles.opcionFiltro,
                    filtroCompetencia === comp && styles.opcionFiltroActivo,
                  ]}
                >
                  <Text style={styles.opcionEmoji}>
                    {comp === null ? '✓' : COMPETENCIA_EMOJIS[comp]}
                  </Text>
                  <Text style={[
                    styles.opcionTexto,
                    filtroCompetencia === comp && styles.opcionTextoActivo,
                  ]}>
                    {comp === null ? 'Todas las competencias' : comp.replace(/_/g, ' ')}
                  </Text>
                  {filtroCompetencia === comp && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {totalMisionesFiltradasDisponibles === 0 && (
        <View style={styles.mensajeVacio}>
          <Text style={styles.mensajeVacioEmoji}>🔍</Text>
          <Text style={styles.mensajeVacioTitulo}>Sin resultados</Text>
          <Text style={styles.mensajeVacioTexto}>
            No hay misiones disponibles con este filtro. Intenta con otra competencia.
          </Text>
        </View>
      )}

      {totalMisionesFiltradasDisponibles > 0 && (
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
      )}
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
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  btnFiltro: { padding: 8 },
  iconoFiltro: { fontSize: 24, color: Colors.primary, fontWeight: '700' },
  nivelBadge: {
    backgroundColor: Colors.primary,
    borderRadius: 100,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  nivelTexto: { color: Colors.surface, fontWeight: '700', fontSize: 13 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContenido: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 16,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalTitulo: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary },
  modalClose: { fontSize: 24, color: Colors.textSecondary, fontWeight: '600' },
  modalScroll: { paddingHorizontal: 20 },
  opcionFiltro: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  opcionFiltroActivo: { backgroundColor: Colors.primaryMuted, marginHorizontal: -20, paddingHorizontal: 20 },
  opcionEmoji: { fontSize: 20, marginRight: 12 },
  opcionTexto: { flex: 1, fontSize: 15, color: Colors.textSecondary, fontWeight: '500' },
  opcionTextoActivo: { color: Colors.primary, fontWeight: '700' },
  checkmark: { fontSize: 18, color: Colors.primary, fontWeight: '700' },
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
  mensajeVacio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    minHeight: 400,
  },
  mensajeVacioEmoji: { fontSize: 64, marginBottom: 16 },
  mensajeVacioTitulo: { fontSize: 20, fontWeight: '700', color: Colors.textPrimary, marginBottom: 8 },
  mensajeVacioTexto: { fontSize: 14, color: Colors.textSecondary, textAlign: 'center', lineHeight: 20 },
});
