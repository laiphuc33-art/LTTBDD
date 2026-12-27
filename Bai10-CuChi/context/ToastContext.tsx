import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, space } from '../theme';

const ToastContext = createContext<((message: string) => void) | null>(null);

// Đặt bên ngoài bộ điều hướng để thông báo vẫn hiện sau khi quay lại.
export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const { top } = useSafeAreaInsets();

  function show(text: string) {
    clearTimeout(timer.current);
    setMessage(text);
    timer.current = setTimeout(() => setMessage(''), 3000);
  }

  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <ToastContext.Provider value={show}>
      {children}
      {!!message && (
        <View pointerEvents="none" style={[styles.wrap, { top: top + 10 }]}>
          <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.toast}>
            {message}
          </Text>
        </View>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const show = useContext(ToastContext);
  if (!show) throw new Error('Thiếu ToastProvider');
  return show;
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 16, right: 16, alignItems: 'center', zIndex: 100, elevation: 10 },
  toast: {
    maxWidth: 480,
    backgroundColor: colors.text,
    color: colors.white,
    padding: space.lg,
    borderRadius: radius.md,
    fontWeight: '600',
    textAlign: 'center',
  },
});
