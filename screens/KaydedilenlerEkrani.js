import { StyleSheet, Text, View } from 'react-native';

export default function KaydedilenlerEkrani() {
  return (
    <View style={styles.container}>
      <Text style={styles.yazi}>Henüz kayıt yok</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  yazi: { fontSize: 16, color: '#888' },
});