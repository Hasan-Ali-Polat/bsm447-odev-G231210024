import { useCallback, useState } from 'react';
import { StyleSheet, Text, View, FlatList, Pressable, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KAYIT_ANAHTARI = 'kaydedilenSiirler';

export default function KaydedilenlerEkrani({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);

  useFocusEffect(
    useCallback(() => {
      async function yukle() {
        const json = await AsyncStorage.getItem(KAYIT_ANAHTARI);
        setKayitlar(json ? JSON.parse(json) : []);
      }
      yukle();
    }, [])
  );

  function silmeyiSor(siir) {
    Alert.alert(
      'Emin misiniz?',
      `"${siir.title}" kaydedilenlerden çıkarılacak.`,
      [
        { text: 'Vazgeç', style: 'cancel' },
        { text: 'Çıkar', style: 'destructive', onPress: () => cikar(siir) },
      ]
    );
  }

  async function cikar(siir) {
    const yeniListe = kayitlar.filter((s) => s.title !== siir.title);
    await AsyncStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(yeniListe));
    setKayitlar(yeniListe);
  }

  function satirCiz({ item }) {
    return (
      <View style={styles.satir}>
        <Pressable
          style={{ flex: 1 }}
          onPress={() => navigation.navigate('Detay', { siir: item })}
        >
          <Text style={styles.baslik}>{item.title}</Text>
          <Text style={styles.altYazi}>{item.linecount} satır</Text>
        </Pressable>
        <Pressable style={styles.cikarDugme} onPress={() => silmeyiSor(item)}>
          <Text style={styles.cikarYazi}>Çıkar</Text>
        </Pressable>
      </View>
    );
  }

  if (kayitlar.length === 0) {
    return (
      <View style={styles.ortala}>
        <Text style={styles.bos}>Henüz kayıt yok</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.container}
      data={kayitlar}
      keyExtractor={(item, index) => item.title + index}
      renderItem={satirCiz}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  ortala: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  bos: { fontSize: 16, color: '#888' },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  baslik: { fontSize: 16, fontWeight: '600' },
  altYazi: { fontSize: 13, color: '#888', marginTop: 2 },
  cikarDugme: { backgroundColor: '#c0392b', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, marginLeft: 10 },
  cikarYazi: { color: '#fff', fontWeight: '600' },
});