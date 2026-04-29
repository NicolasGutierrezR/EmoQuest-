import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGameStore } from '../../store/useGameStore';
import { useXP } from '../../hooks/useXP';
import { AvatarCircle } from '../../components/AvatarCircle';
import { XPBar } from '../../components/XPBar';
import { InsigniaChip } from '../../components/InsigniaChip';
import { insignias } from '../../data/insignias';
import { Colors } from '../../constants/colors';

// Perfil: visualización del progreso SEL completo (Octalysis CD2 + CD6)
export default function PerfilScreen() {
  const nombreUsuario = useGameStore((s) => s.nombreUsuario);
  const nivel = useGameStore((s) => s.nivel);
  const xpTotal = useGameStore((s) => s.xpTotal);
  const rachaActual = useGameStore((s) => s.rachaActual);
  const misionesCompletadas = useGameStore((s) => s.misionesCompletadas);
  const insigniasObtenidas = useGameStore((s) => s.insigniasObtenidas);
  const setNombreUsuario = useGameStore((s) => s.setNombreUsuario);

  const { xpEnNivelActual, xpRangoNivel } = useXP();

  const [modalVisible, setModalVisible] = useState(false);
  const [nuevoNombre, setNuevoNombre] = useState(nombreUsuario);

  const handleGuardarNombre = () => {
    const nombre = nuevoNombre.trim();
    if (!nombre) {
      Alert.alert('Nombre inválido', 'El nombre no puede estar vacío.');
      return;
    }
    setNombreUsuario(nombre);
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Avatar y nombre */}
        <View style={styles.avatarSeccion}>
          <AvatarCircle nivel={nivel} emoji="🧠" />
          <Text style={styles.nombre}>{nombreUsuario}</Text>
          <TouchableOpacity
            style={styles.editarBtn}
            onPress={() => {
              setNuevoNombre(nombreUsuario);
              setModalVisible(true);
            }}
          >
            <Text style={styles.editarBtnTexto}>Editar nombre</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statNum}>{misionesCompletadas.length}</Text>
            <Text style={styles.statLabel}>Misiones</Text>
          </View>
          <View style={styles.separador} />
          <View style={styles.statItem}>
            <Text style={styles.statNum}>{rachaActual}</Text>
            <Text style={styles.statLabel}>Racha 🔥</Text>
          </View>
          <View style={styles.separador} />
          <View style={styles.statItem}>
            <Text style={styles.statNum}>{xpTotal}</Text>
            <Text style={styles.statLabel}>XP total</Text>
          </View>
        </View>

        {/* Barra XP */}
        <View style={styles.xpCard}>
          <Text style={styles.seccionTitulo}>Progreso de nivel</Text>
          <XPBar
            xpActual={xpEnNivelActual}
            xpMaximo={xpRangoNivel}
            nivel={nivel}
          />
        </View>

        {/* Insignias */}
        <View style={styles.insigniasCard}>
          <Text style={styles.seccionTitulo}>
            Insignias · {insigniasObtenidas.length}/{insignias.length}
          </Text>
          <View style={styles.insigniasGrid}>
            {insignias.map((insignia) => (
              <InsigniaChip
                key={insignia.id}
                insignia={insignia}
                obtenida={insigniasObtenidas.includes(insignia.id)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Modal para editar nombre */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalFondo}>
          <View style={styles.modalContenido}>
            <Text style={styles.modalTitulo}>¿Cómo te llamas?</Text>
            <TextInput
              style={styles.modalInput}
              value={nuevoNombre}
              onChangeText={setNuevoNombre}
              placeholder="Tu nombre de explorador"
              placeholderTextColor={Colors.textTertiary}
              maxLength={30}
              autoFocus
            />
            <View style={styles.modalBotones}>
              <TouchableOpacity
                style={styles.modalBtnCancelar}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalBtnCancelarTexto}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalBtnGuardar}
                onPress={handleGuardarNombre}
              >
                <Text style={styles.modalBtnGuardarTexto}>Guardar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  avatarSeccion: {
    alignItems: 'center',
    marginBottom: 24,
  },
  nombre: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 12,
  },
  editarBtn: {
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  editarBtnTexto: {
    color: Colors.primary,
    fontWeight: '600',
    fontSize: 13,
  },
  statsCard: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
  },
  statItem: {
    alignItems: 'center',
  },
  statNum: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  separador: {
    width: 1,
    height: 40,
    backgroundColor: Colors.border,
  },
  xpCard: {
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
  seccionTitulo: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  insigniasCard: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
  },
  insigniasGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  modalFondo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modalContenido: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 24,
    width: '100%',
    maxWidth: 400,
  },
  modalTitulo: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 16,
  },
  modalInput: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 16,
  },
  modalBotones: {
    flexDirection: 'row',
    gap: 12,
  },
  modalBtnCancelar: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  modalBtnCancelarTexto: {
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  modalBtnGuardar: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  modalBtnGuardarTexto: {
    color: Colors.surface,
    fontWeight: '700',
  },
});
