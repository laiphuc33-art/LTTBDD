import { useRef, useState, type ComponentRef, type ReactNode } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useHeaderHeight } from '@react-navigation/elements';
import ConfirmModal from '../components/ConfirmModal';
import { useToast } from '../context/ToastContext';
import Chip from '../components/Chip';
import BookingTimePicker from '../components/BookingTimePicker';
import { useBookings } from '../context/BookingsContext';
import { CAFES } from '../data/cafes';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';
import { joinTime, splitTime } from '../utils/bookingTime';
import { validateBooking, type BookingErrors } from '../utils/validate';

type Props = NativeStackScreenProps<RootStackParamList, 'Booking'>;
type FieldProps = { label: string; error?: string; children: ReactNode };

function Field({ label, error, children }: FieldProps) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={styles.label}>{label}</Text>
      {children}
      {!!error && (
        <Text accessibilityRole="alert" style={styles.error}>
          {error}
        </Text>
      )}
    </View>
  );
}

export default function BookingScreen({ route, navigation }: Props) {
  const cafe = CAFES.find((item) => item.id === route.params.cafeId);
  const { add } = useBookings();
  const headerHeight = useHeaderHeight();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const show = useToast();
  const [confirming, setConfirming] = useState(false);
  const saved = useRef(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('2');
  const [dateTime, setDateTime] = useState(() => splitTime(new Date(Date.now() + 3600000)));
  const [note, setNote] = useState('');
  const [remind, setRemind] = useState(true);
  const [attempts, setAttempts] = useState(0);

  if (!cafe) return <Text>Không tìm thấy quán cà phê.</Text>;

  // Hiện lỗi sau lần gửi đầu tiên, tự xóa từng lỗi khi người dùng sửa đúng.
  const form = { name, phone, guests, when: joinTime(dateTime) };
  const errors: BookingErrors = attempts > 0 ? validateBooking(form) : {};

  function submit() {
    if (!cafe || saved.current) return;
    Keyboard.dismiss();
    setAttempts((count) => count + 1);
    // Kiểm tra lại giờ hiện tại ngay lúc bấm nút.
    const invalid = validateBooking(form);
    if (Object.keys(invalid).length) {
      if (invalid.name || invalid.phone) scroll.current?.scrollTo({ y: 0 });
      return;
    }

    setConfirming(true);
  }

  // Chỉ thêm lịch sau khi xác nhận. Người dùng có thể đã để hộp thoại mở quá lâu.
  function confirmBooking() {
    if (!cafe || saved.current) return;
    setConfirming(false);
    if (Object.keys(validateBooking(form)).length) {
      setAttempts((count) => count + 1);
      show('Vui lòng kiểm tra lại ngày giờ đặt bàn.');
      return;
    }
    saved.current = true;
    add({
      id: String(Date.now()),
      cafe,
      name: name.trim(),
      phone,
      guests: Number(guests),
      when: form.when.toISOString(),
      note: note.trim(),
      remind,
    });
    show('Đã lưu lịch đặt bàn tại ' + cafe.name + '.');
    navigation.goBack();
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      keyboardVerticalOffset={headerHeight}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        ref={scroll}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.wrapper}
      >
        <View style={styles.banner}>
          <Text style={styles.title}>Đặt bàn tại {cafe.name}</Text>
          <Text style={styles.address}>{cafe.address}</Text>
        </View>
        <View style={styles.form}>
          <Field label="Họ và tên" error={errors.name}>
            <TextInput
              accessibilityLabel="Họ và tên"
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Nguyễn Văn A"
              autoCapitalize="words"
              autoComplete="name"
              placeholderTextColor={colors.muted}
            />
          </Field>
          <Field label="Số điện thoại" error={errors.phone}>
            <TextInput
              accessibilityLabel="Số điện thoại"
              style={styles.input}
              value={phone}
              keyboardType="phone-pad"
              autoComplete="tel"
              onChangeText={setPhone}
              placeholder="09xxxxxxxx"
              placeholderTextColor={colors.muted}
            />
          </Field>
          <Field label="Số người (1–6)" error={errors.guests}>
            <View style={styles.row}>
              <TextInput
                accessibilityLabel="Số người"
                value={guests}
                onChangeText={setGuests}
                selectTextOnFocus
                keyboardType="number-pad"
                style={[styles.input, styles.count]}
              />
              {[1, 2, 4, 6].map((count) => (
                <Chip
                  key={count}
                  label={String(count)}
                  active={guests === String(count)}
                  onPress={() => setGuests(String(count))}
                />
              ))}
            </View>
          </Field>
          <Field label="Ngày giờ" error={errors.when}>
            <BookingTimePicker value={dateTime} onChange={setDateTime} />
          </Field>
          <Field label="Ghi chú (không bắt buộc)">
            <TextInput
              accessibilityLabel="Ghi chú"
              style={[styles.input, styles.note]}
              multiline
              value={note}
              onChangeText={setNote}
              placeholder="Ví dụ, cần ổ cắm hoặc chỗ yên tĩnh"
              placeholderTextColor={colors.muted}
            />
          </Field>
          <View style={styles.row}>
            <Text style={[styles.label, { flex: 1 }]}>Nhắc lịch trước 30 phút</Text>
            <Switch
              accessibilityLabel="Nhắc lịch trước 30 phút"
              value={remind}
              onValueChange={setRemind}
              thumbColor={remind ? colors.primary : colors.white}
              trackColor={{ true: '#D8B799', false: '#DDCFC0' }}
            />
          </View>
          <Pressable style={styles.button} accessibilityRole="button" onPress={submit}>
            <Text style={styles.buttonText}>Đặt bàn</Text>
          </Pressable>
          <Text style={styles.hint}>
            Bài thực hành chỉ lưu lịch trong phiên này. Ứng dụng chưa gửi thông báo hay liên hệ quán.
          </Text>
        </View>
      </ScrollView>
      <ConfirmModal
        visible={confirming}
        title="Xác nhận đặt bàn"
        confirmText="Đặt bàn"
        message={[
          cafe.name,
          name.trim() + ' · ' + phone,
          dateTime.time +
            ' ngày ' +
            dateTime.date.split('-').reverse().join('/') +
            ' · ' +
            guests +
            ' người',
          note.trim() && 'Ghi chú: ' + note.trim(),
        ]
          .filter(Boolean)
          .join('\n')}
        onCancel={() => setConfirming(false)}
        onConfirm={confirmBooking}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  wrapper: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: space.lg, paddingBottom: 48 },
  banner: {
    backgroundColor: colors.primary,
    padding: space.xl,
    gap: 5,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
  },
  title: { fontSize: 22, fontWeight: '700', color: colors.white },
  address: { fontSize: 15, color: colors.card },
  form: {
    backgroundColor: colors.card,
    padding: space.lg,
    gap: space.lg,
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  label: { fontSize: 15, fontWeight: '600', color: colors.text },
  error: { color: '#AE2536', fontSize: 14 },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#DAC6B3',
    fontSize: 16,
    color: colors.text,
    borderRadius: radius.sm,
    padding: 11,
    minHeight: 46,
  },
  row: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: space.sm },
  count: { width: 60, textAlign: 'center', marginRight: 4 },
  note: { height: 76, textAlignVertical: 'top' },
  button: {
    padding: 15,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  buttonText: { color: colors.white, fontWeight: '700', fontSize: 16 },
  hint: { fontSize: 13, color: colors.muted, lineHeight: 19, textAlign: 'center' },
});
