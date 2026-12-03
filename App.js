import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const API_URL = 'https://poetrydb.org/author/William%20Shakespeare';

export default function App() {
  const [siirler, setSiirler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

  useEffect(() => {
    async function siirleriGetir() {
      try {
        const cevap = await fetch(API_URL);
        const veri = await cevap.json();
        console.log('Gelen şiir sayısı:', veri.length);
        console.log('İlk şiir:', veri[0].title, '-', veri[0].linecount, 'satır');
        setSiirler(veri);
      } catch (e) {
        setHata('Şiirler yüklenemedi');
      } finally {
        setYukleniyor(false);
      }
    }
    siirleriGetir();
  }, []);

  if (yukleniyor) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.container}>
        <Text>{hata}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.baslik}>{siirler.length} şiir yüklendi</Text>
      <Text>İlk şiir: {siirler[0].title}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  baslik: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
});