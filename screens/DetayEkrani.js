import { StyleSheet, Text, ScrollView } from 'react-native';

export default function DetayEkrani({ route }) {
  const { siir } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.baslik}>{siir.title}</Text>
      <Text style={styles.yazar}>{siir.author} · {siir.linecount} satır</Text>

      {siir.lines.map((satir, index) => (
        <Text key={index} style={styles.satir}>
          {satir === '' ? ' ' : satir}
        </Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  baslik: { fontSize: 22, fontWeight: 'bold', marginBottom: 4 },
  yazar: { fontSize: 14, color: '#888', marginBottom: 16 },
  satir: { fontSize: 16, lineHeight: 24 },
});