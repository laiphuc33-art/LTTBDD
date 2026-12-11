import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cà phê gần tôi</Text>
      <Text style={styles.sub}>Xin chào React Native!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5E6D3' },
  title: { fontSize: 32, fontWeight: '700', color: '#5D4037' },
  sub: { marginTop: 8, color: '#8D6E63' },
});