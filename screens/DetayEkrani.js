import { useEffect, useState } from 'react';
import { StyleSheet, Text, ScrollView, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KAYIT_ANAHTARI = 'kaydedilenSiirler';

export default function DetayEkrani({ route }) {
  const { siir } = route.params;
  const [kayitliMi, setKayitliMi] = useState(false);

  useEffect(() => {
    async function kontrolEt() {
      const json = await AsyncStorage.getItem(KAYIT_ANAHTARI);
      const liste = json ? JSON.parse(json) : [];
      setKayitliMi(liste.some((s) => s.title === siir.title));
    }
    kontrolEt();
  }, [siir]);

  async function kaydetVeyaCikar() {
    const json = await AsyncStorage.getItem(KAYIT_ANAHTARI);
    let liste = json ? JSON.parse(json) : [];

    if (kayitliMi) {
      liste = liste.filter((s) => s.title !== siir.title);
    } else {
      liste.push(siir);
    }

    await AsyncStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(liste));
    setKayitliMi(!kayitliMi);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.baslik}>{siir.title}</Text>
      <Text style={styles.yazar}>{siir.author} · {siir.linecount} satır</Text>

      <Pressable
        style={[styles.dugme, kayitliMi && styles.dugmeKayitli]}
        onPress={kaydetVeyaCikar}
      >
        <Text style={styles.dugmeYazi}>
          {kayitliMi ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>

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
  yazar: { fontSize: 14, color: '#888', marginBottom: 12 },
  dugme: {
    backgroundColor: '#4a6fa5',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  dugmeKayitli: { backgroundColor: '#c0392b' },
  dugmeYazi: { color: '#fff', fontWeight: '600', fontSize: 15 },
  satir: { fontSize: 16, lineHeight: 24 },
});