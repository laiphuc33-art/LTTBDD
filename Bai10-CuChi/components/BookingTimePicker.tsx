import { useState } from 'react';
import { Keyboard, Platform, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Chip from './Chip';
import { joinTime, splitTime, type PickerProps } from '../utils/bookingTime';

export default function BookingTimePicker({ value, onChange }: PickerProps) {
  const [mode, setMode] = useState<'date' | 'time' | null>(null);

  function open(next: 'date' | 'time') {
    Keyboard.dismiss();
    setMode(next);
  }
  return (
    <View style={{ gap: 8 }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        <Chip label={value.date.split('-').reverse().join('/')} active={mode === 'date'}
          onPress={() => open('date')} />
        <Chip label={value.time} active={mode === 'time'} onPress={() => open('time')} />
      </View>
      {mode && (
        <DateTimePicker
          key={mode}
          mode={mode}
          value={joinTime(value)}
          is24Hour
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          themeVariant="light"
          onDismiss={() => setMode(null)}
          onValueChange={(_, picked) => {
            const parts = splitTime(picked);
            onChange({ ...value, [mode]: parts[mode] });
            if (Platform.OS === 'android') setMode(null);
          }}
        />
      )}
      {mode && Platform.OS === 'ios' && (
        <Chip label="Xong" active onPress={() => setMode(null)} />
      )}
    </View>
  );
}
