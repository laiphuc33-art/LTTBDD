import { useRef } from 'react';
import { Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, space } from '../theme';

type Action = { label: string; onPress: () => void };
type Props = { visible: boolean; title: string; actions: Action[]; onClose: () => void };

export default function ActionSheet({ visible, title, actions, onClose }: Props) {
  const { bottom } = useSafeAreaInsets();
  const pending = useRef<Action | null>(null);

  function select(action: Action) {
    // Trên iPhone, chờ Modal đóng hẳn trước khi mở bảng chia sẻ.
    if (Platform.OS === 'ios') pending.current = action;
    onClose();
    if (Platform.OS !== 'ios') action.onPress();
  }

  function afterClose() {
    const action = pending.current;
    pending.current = null;
    action?.onPress();
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      onDismiss={afterClose}
    >
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessible={false} />
        <View style={[styles.sheet, { paddingBottom: bottom + space.lg }]} accessibilityViewIsModal>
          <View style={styles.handle} />
          <Text style={styles.title}>{title}</Text>
          <ScrollView>
            {actions.map((action) => (
              <Pressable
                key={action.label}
                accessibilityRole="button"
                onPress={() => select(action)}
                style={({ pressed }) => [styles.item, pressed && { backgroundColor: colors.bg }]}
              >
                <Text style={styles.label}>{action.label}</Text>
              </Pressable>
            ))}
          </ScrollView>
          <Pressable accessibilityRole="button" style={styles.cancel} onPress={onClose}>
            <Text style={styles.cancelText}>Hủy</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'rgba(39,24,15,0.45)',
  },
  sheet: {
    width: '100%',
    maxWidth: 540,
    maxHeight: '92%',
    backgroundColor: colors.card,
    paddingHorizontal: space.xl,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    marginTop: 10,
    backgroundColor: '#D7C1AD',
  },
  title: { fontWeight: '700', fontSize: 22, marginVertical: space.lg, color: colors.text },
  item: { paddingVertical: 16, borderTopWidth: 1, borderColor: colors.bg },
  label: { fontSize: 16, fontWeight: '500', color: colors.text },
  cancel: { backgroundColor: colors.bg, borderRadius: radius.md, padding: 15, marginTop: space.sm },
  cancelText: { color: colors.text, fontWeight: '700', fontSize: 16, textAlign: 'center' },
});
