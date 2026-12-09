import {
  View,
  Text,
  Image,
  ScrollView,
  Button,
  Linking,
  StyleSheet,
} from 'react-native';
import { useKayitlar } from '../KayitContext';

export default function DetayScreen({ route }) {
  // Seçilen oyun navigasyon parametresiyle gelir (global değişken yok)
  const { oyun } = route.params;
  const { kaydet, cikar, kayitliMi } = useKayitlar();
  const kayitli = kayitliMi(oyun.id);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: oyun.thumbnail }} style={styles.resim} />
      <Text style={styles.baslik}>{oyun.title}</Text>
      <Text style={styles.aciklama}>{oyun.short_description}</Text>

      <Text style={styles.bilgi}>Platform: {oyun.platform}</Text>
      <Text style={styles.bilgi}>Yayıncı: {oyun.publisher}</Text>
      <Text style={styles.bilgi}>Çıkış tarihi: {oyun.release_date}</Text>

      <View style={styles.dugme}>
        <Button
          title={kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
          color={kayitli ? 'gray' : 'green'}
          onPress={() => (kayitli ? cikar(oyun.id) : kaydet(oyun))}
        />
      </View>

      <View style={styles.dugme}>
        <Button
          title="Oyun sayfasını aç"
          color="tomato"
          onPress={() => Linking.openURL(oyun.game_url)}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  resim: { width: '100%', height: 200, borderRadius: 8 },
  baslik: { fontSize: 22, fontWeight: 'bold', marginTop: 12 },
  aciklama: { fontSize: 15, marginVertical: 10, lineHeight: 21 },
  bilgi: { fontSize: 14, color: '#444', marginBottom: 4 },
  dugme: { marginTop: 16 },
});
