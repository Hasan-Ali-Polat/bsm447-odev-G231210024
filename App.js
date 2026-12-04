import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ActivityIndicator, FlatList, TextInput } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const API_URL = 'https://poetrydb.org/author/William%20Shakespeare';

export default function App() {
  const [siirler, setSiirler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);
  const [arama, setArama] = useState('');

  useEffect(() => {
    async function siirleriGetir() {
      try {
        const cevap = await fetch(API_URL);
        const veri = await cevap.json();
        setSiirler(veri);
      } catch (e) {
        setHata('Şiirler yüklenemedi');
      } finally {
        setYukleniyor(false);
      }
    }
    siirleriGetir();
  }, []);

  const gorunenSiirler = siirler.filter((siir) =>
    siir.title.toLowerCase().includes(arama.toLowerCase())
  );

  function satirCiz({ item }) {
    const satirSayisi = Number(item.linecount);
    const kisaMi = satirSayisi <= 14;

    return (
      <View style={styles.satir}>
        <View style={{ flex: 1 }}>
          <Text style={styles.baslik}>{item.title}</Text>
          <Text style={styles.altYazi}>{satirSayisi} satır</Text>
        </View>
        <View style={[styles.rozet, kisaMi ? styles.kisa : styles.uzun]}>
          <Text style={styles.rozetYazi}>{kisaMi ? 'Kısa' : 'Uzun'}</Text>
        </View>
      </View>
    );
  }

  if (yukleniyor) {
    return (
      <View style={styles.ortala}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.ortala}>
        <Text>{hata}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.aramaKutusu}
        placeholder="Şiir ara..."
        value={arama}
        onChangeText={setArama}
      />
      <FlatList
        data={gorunenSiirler}
        keyExtractor={(item, index) => item.title + index}
        renderItem={satirCiz}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 50 },
  ortala: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  aramaKutusu: {
    marginHorizontal: 14,
    marginBottom: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    fontSize: 15,
  },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  baslik: { fontSize: 16, fontWeight: '600' },
  altYazi: { fontSize: 13, color: '#888', marginTop: 2 },
  rozet: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  kisa: { backgroundColor: '#d4f5dd' },
  uzun: { backgroundColor: '#fde2c8' },
  rozetYazi: { fontSize: 12, fontWeight: '600' },
});