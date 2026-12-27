import { useMemo, useRef, type ReactNode } from 'react';
import { Animated, PanResponder, Platform, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colors, radius, space } from '../theme';

const THRESHOLD = -90;
const useNativeDriver = Platform.OS !== 'web';

export default function SwipeRow({ children, onDelete }: { children: ReactNode; onDelete: () => void }) {
  const x = useRef(new Animated.Value(0)).current;
  const dragged = useRef(false);
  const width = useRef(400);
  const onDeleteRef = useRef(onDelete);
  onDeleteRef.current = onDelete;

  const pan = useMemo(() => {
    function reset() {
      Animated.spring(x, { toValue: 0, useNativeDriver, overshootClamping: true }).start();
    }

    return PanResponder.create({
      // Chỉ nhận thao tác ngang, để danh sách vẫn cuộn dọc được.
      onMoveShouldSetPanResponderCapture: (_, { dx, dy }) => dx < -10 && -dx > Math.abs(dy),
      onPanResponderGrant: () => {
        dragged.current = true;
        x.stopAnimation();
      },
      onPanResponderMove: (_, { dx }) => x.setValue(Math.min(0, dx)),
      onPanResponderTerminate: reset,
      onPanResponderRelease: (_, { dx }) => {
        if (dx > THRESHOLD) return reset();
        Animated.timing(x, { toValue: -width.current, duration: 175, useNativeDriver }).start(
          ({ finished }) => {
            if (finished) onDeleteRef.current();
          },
        );
      },
    });
  }, [x]);

  // Trình duyệt có thể phát thêm click sau khi thả chuột kéo thẻ.
  // Chặn click đó trước khi nó mở chi tiết hoặc kích hoạt nút tim.
  const content =
    Platform.OS === 'web' ? (
      <div
        style={{ touchAction: 'pan-y', userSelect: 'none' }}
        onPointerDownCapture={() => {
          dragged.current = false;
        }}
        onClickCapture={(event) => {
          if (dragged.current && event.detail > 0) {
            event.stopPropagation();
            event.preventDefault();
          }
        }}
      >
        {children}
      </div>
    ) : (
      children
    );

  return (
    <View
      style={styles.wrap}
      onLayout={(e) => {
        width.current = e.nativeEvent.layout.width;
      }}
    >
      <View style={styles.behind}>
        <Ionicons name="trash-outline" color={colors.white} size={21} />
        <Text style={styles.label}>Xóa</Text>
      </View>
      <Animated.View {...pan.panHandlers} style={[styles.front, { transform: [{ translateX: x }] }]}>
        {content}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { borderRadius: radius.lg, overflow: 'hidden' },
  behind: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: '#AE394A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingRight: space.lg,
    gap: 6,
  },
  label: { color: colors.white, fontWeight: '700' },
  front: { backgroundColor: colors.card },
});
