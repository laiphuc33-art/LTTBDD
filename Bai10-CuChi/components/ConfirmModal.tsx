import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';

type Props = {
  visible: boolean;
  title: string;
  message: string;
  confirmText: string;
  onCancel: () => void;
  onConfirm: () => void;
  destructive?: boolean;
};

export default function ConfirmModal(props: Props) {
  const { visible, title, message, confirmText, onCancel, onConfirm, destructive } = props;
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onCancel}>
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onCancel} accessible={false} />
        <View style={styles.box} accessibilityViewIsModal>
          <Text style={styles.title}>{title}</Text>
          <ScrollView style={{ flexShrink: 1 }}>
            <Text style={styles.message}>{message}</Text>
          </ScrollView>
          <View style={styles.row}>
            <Pressable accessibilityRole="button" style={styles.cancel} onPress={onCancel}>
              <Text style={styles.label}>Hủy</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={onConfirm}
              style={[styles.ok, destructive && { backgroundColor: '#AD3548' }]}
            >
              <Text style={[styles.label, { color: colors.white }]}>{confirmText}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.xl,
    backgroundColor: 'rgba(39,24,15,0.48)',
  },
  box: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '85%',
    padding: space.xl,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    gap: space.lg,
  },
  title: { color: colors.text, fontSize: 21, fontWeight: '700' },
  message: { fontSize: 16, lineHeight: 25, color: colors.text },
  row: { flexDirection: 'row', gap: space.md },
  cancel: { flex: 1, backgroundColor: colors.bg, padding: 14, borderRadius: radius.md },
  ok: { flex: 1, backgroundColor: colors.primary, padding: 14, borderRadius: radius.md },
  label: { textAlign: 'center', color: colors.text, fontSize: 16, fontWeight: '700' },
});
