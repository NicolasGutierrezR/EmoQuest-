import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useGameStore } from '../../store/useGameStore';
import { useXP } from '../../hooks/useXP';
import { useStreak } from '../../hooks/useStreak';
import AvatarCircle from '../../components/AvatarCircle';
import XPBar from '../../components/XPBar';
import InsigniaChip from '../../components/InsigniaChip';
import { INSIGNIAS } from '../../data/insignias';
import { Colors } from '../../constants/colors';

/**
 * Pantalla de perfil del usuario
 * Muestra estadísticas, insignias y permite editar el nombre
 * Bisquerra: el perfil visualiza el crecimiento emocional acumulado del usuario
 */
export default function PerfilScreen() {
  const nombreUsuario = useGameStore((s) => s.nombreUsuario);
  const nivel = useGameStore((s) => s.nivel);
  const xpTotal = useGameStore((s) => s.xpTotal);
  const misionesCompletadas = useGameStore((s) => s.misionesCompletadas);
  const insigniasObtenidas = useGameStore((s) => s.insigniasObtenidas);
  const setNombreUsuario = useGameStore((s) => s.setNombreUsuario);
  const { xpParaSiguienteNivel } = useXP();
  const { rachaActual } = useStreak();

  const [modalNombre, setModalNombre] = useState(false);
  const [nuevoNombre, setNuevoNombre] = useState(nombreUsuario);

  const xpMax = xpParaSiguienteNivel(nivel);
  const xpEnNivel = Math.max(0, xpTotal - (nivel - 1) * 200);

  const guardarNombre = () => {
    const nombreLimpio = nuevoNombre.trim();
    if (!nombreLimpio) {
      Alert.alert('Nombre inválido', 'El nombre no puede estar vacío.');
      return;
    }
    setNombreUsuario(nombreLimpio);
    setModalNombre(false);
  };

  return (
    <SafeAreaView style={styles.segura}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.contenido}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar grande centrado */}
        <View style={styles.centrado}>
          <AvatarCircle nivel={nivel} emoji="🧭" />
          <Text style={styles.nombre}>{nombreUsuario}</Text>
          <TouchableOpacity
            style={styles.botonEditarNombre}
            onPress={() => {
              setNuevoNombre(nombreUsuario);
              setModalNombre(true);
            }}
            activeOpacity={0.7}
          >
            <Text style={styles.textoEditarNombre}>✏️ Editar nombre</Text>
          </TouchableOpacity>
        </View>

        {/* Stats en fila */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumero}>{misionesCompletadas.length}</Text>
            <Text style={styles.statEtiqueta}>Misiones</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumero}>{rachaActual}</Text>
            <Text style={styles.statEtiqueta}>🔥 Racha</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumero}>{xpTotal}</Text>
            <Text style={styles.statEtiqueta}>XP total</Text>
          </View>
        </View>

        {/* Barra de XP */}
        <View style={styles.seccion}>
          <Text style={styles.tituloSeccion}>Progreso de nivel</Text>
          <XPBar
            xpActual={xpEnNivel}
            xpMaximo={xpMax}
            nivel={nivel}
          />
        </View>

        {/* Insignias */}
        <View style={styles.seccion}>
          <Text style={styles.tituloSeccion}>
            Insignias ({insigniasObtenidas.length}/{INSIGNIAS.length})
          </Text>
          <View style={styles.gridInsignias}>
            {INSIGNIAS.map((insignia) => (
              <InsigniaChip
                key={insignia.id}
                insignia={insignia}
                obtenida={insigniasObtenidas.includes(insignia.id)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Modal de edición de nombre */}
      <Modal
        visible={modalNombre}
        transparent
        animationType="fade"
        onRequestClose={() => setModalNombre(false)}
      >
        <View style={styles.fondoModal}>
          <View style={styles.contenidoModal}>
            <Text style={styles.tituloModal}>Editar nombre</Text>
            <TextInput
              style={styles.inputNombre}
              value={nuevoNombre}
              onChangeText={setNuevoNombre}
              placeholder="Tu nombre"
              placeholderTextColor={Colors.textTertiary}
              maxLength={30}
              autoFocus
            />
            <View style={styles.botonesModal}>
              <TouchableOpacity
                style={styles.botonCancelar}
                onPress={() => setModalNombre(false)}
                activeOpacity={0.7}
              >
                <Text style={styles.textoCancelar}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.botonGuardar}
                onPress={guardarNombre}
                activeOpacity={0.8}
              >
                <Text style={styles.textoGuardar}>Guardar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  centrado: {
    alignItems: 'center',
    marginBottom: 24,
    paddingTop: 20,
  },
  nombre: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginTop: 12,
    marginBottom: 8,
  },
  botonEditarNombre: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  textoEditarNombre: {
    fontSize: 13,
    color: Colors.primaryDark,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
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
  seccion: {
    marginBottom: 20,
  },
  tituloSeccion: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  gridInsignias: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  fondoModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  contenidoModal: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 24,
    width: '100%',
    maxWidth: 360,
  },
  tituloModal: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 16,
    textAlign: 'center',
  },
  inputNombre: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.border,
    padding: 14,
    fontSize: 16,
    color: Colors.textPrimary,
    marginBottom: 16,
  },
  botonesModal: {
    flexDirection: 'row',
    gap: 10,
  },
  botonCancelar: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  textoCancelar: {
    color: Colors.textSecondary,
    fontSize: 15,
    fontWeight: '600',
  },
  botonGuardar: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  textoGuardar: {
    color: Colors.surface,
    fontSize: 15,
    fontWeight: '700',
  },
});
