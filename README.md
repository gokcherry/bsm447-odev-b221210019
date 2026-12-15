# BSM447 Dönem Ödevi · Yarış Oyunları

| | |
|---|---|
| **Öğrenci no** | B221210019 |
| **Konu** | K17 · Ücretsiz Oyunlar (FreeToGame) |
| **Varyant** | d · Yarış |
| **API** | https://www.freetogame.com/api/games?category=racing |
| **Ek kural** | 10 · Sekme rozeti (Kaydedilenler sekmesinde kayıt sayısı) |
| **Kalıcı veri yöntemi** | AsyncStorage |

Veri: [FreeToGame.com](https://www.freetogame.com)

## Ekranlar

- **Liste**: API'den yarış oyunlarını çeker, FlatList ile listeler, arama kutusu listeyi süzer.
- **Detay**: Seçilen oyunun ayrıntısı, "Kaydet / Kaydedilenlerden çıkar" ve "Oyun sayfasını aç" düğmeleri.
- **Kaydedilenler**: Kaydedilen oyunlar; uygulama kapatılıp açılınca yerinde durur.

Liste ve Kaydedilenler alt sekmelerde (Bottom Tab), Detay Stack Navigator ile üstte açılır.

## Çalıştırma

```bash
npm install
npx expo start
```

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| <img src="screenshots/01-liste.jpg" alt="Liste ekranı" width="240" /> | <img src="screenshots/02-detay.jpg" alt="Detay ekranı" width="240" /> | <img src="screenshots/03-kaydedilenler.jpg" alt="Kaydedilenler ekranı" width="240" /> |

## APK

- [Android APK indir (EAS Preview)](https://expo.dev/artifacts/eas/aIET44Wy25ZrEG6Vh3gevTaH5p60m0EWKa6ZdLNu568.apk)
- [EAS Build sayfası](https://expo.dev/accounts/gokcherry/projects/bsm447-odev-b221210019/builds/4c41fe52-dea8-4628-905c-ca88e15e2b84)

## Ekran kaydı

[Uygulama ekran kaydını izle (Google Drive)](https://drive.google.com/file/d/1BAIGSDeqWZjQx1Lg2amdZgugdckQAbYS/view?usp=drive_link)
