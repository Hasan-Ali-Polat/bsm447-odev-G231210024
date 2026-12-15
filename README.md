# Shakespeare Şiirleri · BSM447 Dönem Ödevi

| | |
|---|---|
| **Öğrenci No** | G231210024 |
| **Konu ve varyant** | K06 Şiir Antolojisi · b) William Shakespeare |
| **API** | https://poetrydb.org/author/William%20Shakespeare |
| **Ek kural** | 4 · Silerken onay |
| **Kalıcı veri yöntemi** | AsyncStorage (`@react-native-async-storage/async-storage`) |

## Uygulama

React Native + Expo ile üç ekranlı bir şiir uygulaması.

- **Liste:** PoetryDB'den Shakespeare'in şiirleri `fetch` + `useEffect` ile çekilir ve `FlatList` ile listelenir. Her satırda başlık, satır sayısı ve "Kısa" (≤ 14 satır) / "Uzun" rozeti vardır. Üstteki arama kutusu listeyi büyük/küçük harfe duyarsız süzer. "Rastgele şiir" düğmesi rastgele bir şiirin detayını açar.
- **Detay:** Seçilen şiir navigasyon parametresiyle (`route.params`) gelir ve satır satır gösterilir. "Kaydet / Kaydedilenlerden çıkar" düğmesi buradadır.
- **Kaydedilenler:** Kaydedilen şiirler AsyncStorage'da tutulur; uygulama kapatılıp açılınca yerinde durur.

**Navigasyon:** Liste ve Kaydedilenler alt sekmelerde (Bottom Tab Navigator); Detay, Stack Navigator ile bunların üstünde açılır.

**Ek kural 4 (Silerken onay):** Kaydedilenlerden çıkarırken (hem Kaydedilenler ekranında hem Detay ekranında) "Emin misiniz?" sorulur; "Vazgeç" seçilirse kayıt kalır.

## Ekran görüntüleri

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| <img src="screenshots/liste.jpeg" width="250"> | <img src="screenshots/detay.jpeg" width="250"> | <img src="screenshots/kaydedilenler.jpeg" width="250"> |

## Bağlantılar

- **APK:** https://expo.dev/artifacts/eas/V9fKeUlwsbCBZkJXtFRmI2ig3FdD1OAbgtgFcF-qqrI.apk
- **Ekran kaydı:** https://youtube.com/shorts/u8i7KX8K4JI

## Çalıştırma

```bash
npm install
npx expo start
```