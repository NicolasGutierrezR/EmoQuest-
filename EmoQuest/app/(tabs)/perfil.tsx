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

// Perfil: visualizacion del progreso SEL completo (Octalysis CD2 + CD6)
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
      Alert.alert('Nombre invalido', 'El nombre no puede estar vacio.');
      return;
    }
    setNombreUsuario(nombre);
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Avatar hero */}
        <View style={styles.heroSeccion}>
          <AvatarCircle nivel={nivel} emoji="🧠" />
          <Text style={styles.nombre}>{nombreUsuario}</Text>
          <TouchableOpacity
            style={styles.editarBtn}
            onPress={() => { setNuevoNombre(nombreUsuario); setModalVisible(true); }}
          >
            <Text style={styles.editarBtnTexto}>✏️ Editar nombre</Text>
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
            <Text style={[styles.statNum, { color: Colors.amber }]}>{rachaActual}</Text>
            <Text style={styles.statLabel}>Racha 🔥</Text>
          </View>
          <View style={styles.separador} />
          <View style={styles.statItem}>
            <Text style={[styles.statNum, { color: Colors.xpGold }]}>{xpTotal}</Text>
            <Text style={styles.statLabel}>XP total</Text>
          </View>
        </View>

        {/* XP progress */}
        <View style={styles.xpCard}>
          <Text style={styles.seccionTitulo}>Progreso de nivel</Text>
          <XPBar xpActual={xpEnNivelActual} xpMaximo={xpRangoNivel} nivel={nivel} />
        </View>

        {/* Badges */}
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

      {/* Modal nombre */}
      <Modal visible={modalVisible} transparent animationType="fade" onRequestClose={() => setModalVisible(false)}>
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
              <TouchableOpacity style={styles.modalBtnCancelar} onPress={() => setModalVisible(false)}>
                <Text style={styles.modalBtnCancelarTexto}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalBtnGuardar} onPress={handleGuardarNombre}>
                <Text style={styles.modalBtnGuardarTexto}>Guardar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const cardShadow = {
  elevation: 4,
  shadowColor: Colors.primaryDark,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.08,
  shadowRadius: 12,
} as const;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 20, paddingBottom: 110 },

  heroSeccion: { alignItems: 'center', marginBottom: 24 },
  nombre: { fontSize: 24, fontWeight: '800', color: Colors.textPrimary, marginTop: 14, letterSpacing: -0.3 },
  editarBtn: {
    marginTop: 10,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 100,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryMuted,
  },
  editarBtnTexto: { color: Colors.primary, fontWeight: '700', fontSize: 13 },

  statsCard: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: 22,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 16,
    ...cardShadow,
  },
  statItem: { alignItems: 'center' },
  statNum: { fontSize: 30, fontWeight: '900', color: Colors.textPrimary, letterSpacing: -0.5 },
  statLabel: { fontSize: 12, color: Colors.textTertiary, marginTop: 3, fontWeight: '500' },
  separador: { width: 1, height: 44, backgroundColor: Colors.border },

  xpCard: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    ...cardShadow,
  },
  seccionTitulo: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: 14 },

  insigniasCard: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: 20,
    ...cardShadow,
  },
  insigniasGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-start', gap: 8 },

  modalFondo: { flex: 1, backgroundColor: 'rgba(14,11,34,0.6)', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24 },
  modalContenido: { backgroundColor: Colors.surface, borderRadius: 28, padding: 28, width: '100%', maxWidth: 400 },
  modalTitulo: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary, marginBottom: 16 },
  modalInput: {
    backgroundColor: Colors.background,
    borderRadius: 16,
    padding: 14,
    fontSize: 16,
    color: Colors.textPrimary,
    borderWidth: 1.5,
    borderColor: Colors.border,
    marginBottom: 20,
  },
  modalBotones: { flexDirection: 'row', gap: 12 },
  modalBtnCancelar: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 100,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  modalBtnCancelarTexto: { color: Colors.textSecondary, fontWeight: '700' },
  modalBtnGuardar: { flex: 1, paddingVertical: 14, borderRadius: 100, backgroundColor: Colors.primary, alignItems: 'center' },
  modalBtnGuardarTexto: { color: Colors.surface, fontWeight: '800', fontSize: 15 },
});
