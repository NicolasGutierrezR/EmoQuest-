import React from 'react';
import {
  View,
  Text,
  SectionList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useGameStore } from '../../store/useGameStore';
import MisionCard from '../../components/MisionCard';
import { MISIONES } from '../../data/misiones';
import { Colors } from '../../constants/colors';
import { NivelDificultad } from '../../types';

interface SeccionMisiones {
  nivel: NivelDificultad;
  data: typeof MISIONES;
}

/**
 * Pantalla de lista de misiones agrupadas por nivel
 * Las misiones de niveles superiores al actual aparecen bloqueadas
 * Bisquerra: la progresión gradual mantiene el desafío óptimo (zona de desarrollo próximo)
 */
export default function MisionesScreen() {
  const router = useRouter();
  const nivel = useGameStore((s) => s.nivel);
  const misionesCompletadas = useGameStore((s) => s.misionesCompletadas);
  const [refrescando, setRefrescando] = React.useState(false);

  // Agrupar misiones por nivel
  const secciones: SeccionMisiones[] = [1, 2, 3, 4, 5].map((n) => ({
    nivel: n as NivelDificultad,
    data: MISIONES.filter((m) => m.nivel === n),
  }));

  const onRefresh = () => {
    setRefrescando(true);
    setTimeout(() => setRefrescando(false), 800);
  };

  return (
    <SafeAreaView style={styles.segura}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitulo}>Misiones 🎯</Text>
        <View style={[styles.nivelBadge, { backgroundColor: Colors.primary }]}>
          <Text style={styles.nivelTexto}>Nivel actual: {nivel}</Text>
        </View>
      </View>

      <SectionList
        sections={secciones}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refrescando}
            onRefresh={onRefresh}
            tintColor={Colors.primary}
          />
        }
        renderSectionHeader={({ section }) => {
          const bloqueada = section.nivel > nivel;
          return (
            <View style={styles.encabezadoSeccion}>
              <Text style={styles.tituloNivel}>
                {bloqueada ? '🔒 ' : ''}Nivel {section.nivel}
              </Text>
              {bloqueada && (
                <Text style={styles.textoDesbloqueado}>
                  Desbloquea en nivel {section.nivel}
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
                <Text style={styles.textoBloqueado}>🔒 {item.titulo}</Text>
              </View>
            );
          }

          return (
            <MisionCard
              mision={item}
              completada={completada}
              onPress={() => {
                if (!completada) {
                  router.push(`/mision/${item.id}`);
                }
              }}
            />
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  segura: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 20,
    paddingBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitulo: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  nivelBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  nivelTexto: {
    color: Colors.surface,
    fontSize: 13,
    fontWeight: '700',
  },
  lista: {
    padding: 20,
    paddingTop: 0,
    paddingBottom: 40,
  },
  encabezadoSeccion: {
    marginTop: 16,
    marginBottom: 8,
  },
  tituloNivel: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  textoDesbloqueado: {
    fontSize: 12,
    color: Colors.textTertiary,
    marginTop: 2,
  },
  misionBloqueada: {
    backgroundColor: Colors.border,
    borderRadius: 12,
    padding: 16,
    marginVertical: 6,
    opacity: 0.6,
  },
  textoBloqueado: {
    color: Colors.textTertiary,
    fontSize: 14,
    fontWeight: '600',
  },
});
