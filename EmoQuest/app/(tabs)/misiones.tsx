import React from 'react';
import {
  View,
  Text,
  SectionList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGameStore } from '../../store/useGameStore';
import { MisionCard } from '../../components/MisionCard';
import { misiones } from '../../data/misiones';
import { Colors } from '../../constants/colors';
import type { Mision } from '../../types';

interface SeccionMisiones {
  title: string;
  nivel: number;
  data: Mision[];
}

// SDT: la estructura por niveles permite al usuario elegir su nivel de desafío
export default function MisionesScreen() {
  const router = useRouter();
  const nivel = useGameStore((s) => s.nivel);
  const misionesCompletadas = useGameStore((s) => s.misionesCompletadas);
  const [refrescando, setRefrescando] = React.useState(false);

  const secciones: SeccionMisiones[] = [1, 2, 3, 4, 5].map((n) => ({
    title: `Nivel ${n}`,
    nivel: n,
    data: misiones.filter((m) => m.nivel === n),
  }));

  const handleRefresh = () => {
    setRefrescando(true);
    setTimeout(() => setRefrescando(false), 600);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.encabezado}>
        <Text style={styles.titulo}>Misiones</Text>
        <View style={styles.nivelBadge}>
          <Text style={styles.nivelTexto}>Nv. {nivel}</Text>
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
            onRefresh={handleRefresh}
            tintColor={Colors.primary}
            colors={[Colors.primary]}
          />
        }
        renderSectionHeader={({ section }) => {
          const bloqueada = section.nivel > nivel;
          return (
            <View style={styles.seccionEncabezado}>
              <Text style={[styles.seccionTitulo, bloqueada && styles.seccionBloqueada]}>
                {section.title} {bloqueada ? '🔒' : ''}
              </Text>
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
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  encabezado: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  nivelBadge: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 4,
  },
  nivelTexto: {
    color: Colors.surface,
    fontWeight: '700',
    fontSize: 13,
  },
  lista: {
    paddingBottom: 40,
  },
  seccionEncabezado: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 6,
  },
  seccionTitulo: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  seccionBloqueada: {
    color: Colors.textTertiary,
  },
  bloqueadoTexto: {
    fontSize: 12,
    color: Colors.textTertiary,
    marginTop: 2,
  },
  misionBloqueada: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    marginVertical: 6,
    marginHorizontal: 16,
    opacity: 0.5,
    borderWidth: 1,
    borderColor: Colors.border,
    borderStyle: 'dashed',
  },
  candado: {
    fontSize: 24,
    marginRight: 12,
  },
  misionBloqueadaTexto: {
    flex: 1,
  },
  misionBloqueadaTitulo: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textTertiary,
  },
  misionBloqueadaDesc: {
    fontSize: 12,
    color: Colors.textTertiary,
    marginTop: 2,
  },
});
