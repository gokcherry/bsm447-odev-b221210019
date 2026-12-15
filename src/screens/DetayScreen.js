import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useKayitlar } from '../KayitContext';

export default function DetayScreen({ route }) {
  // Seçilen oyun navigasyon parametresiyle gelir (global değişken yok)
  const { oyun } = route.params;
  const { kaydet, cikar, kayitliMi } = useKayitlar();
  const kayitli = kayitliMi(oyun.id);

  return (
    <ScrollView
      style={styles.sayfa}
      contentContainerStyle={styles.container}
    >
      <View style={styles.resimCercesi}>
        <Image source={{ uri: oyun.thumbnail }} style={styles.resim} />
      </View>

      <Text style={styles.baslik}>{oyun.title}</Text>

      <View style={styles.kart}>
        <Text style={styles.aciklama}>{oyun.short_description}</Text>
      </View>

      <View style={styles.kart}>
        <View style={styles.bilgiSatir}>
          <Ionicons name="game-controller" size={20} color="#0EA5E9" />
          <Text style={styles.bilgi}>Platform: {oyun.platform}</Text>
        </View>
        <View style={styles.bilgiSatir}>
          <Ionicons name="business" size={20} color="#8B5CF6" />
          <Text style={styles.bilgi}>Yayıncı: {oyun.publisher}</Text>
        </View>
        <View style={[styles.bilgiSatir, { marginBottom: 0 }]}>
          <Ionicons name="calendar" size={20} color="#F97316" />
          <Text style={styles.bilgi}>Çıkış tarihi: {oyun.release_date}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.dugme,
          kayitli ? styles.dugmeCikar : styles.dugmeKaydet,
        ]}
        activeOpacity={0.85}
        onPress={() => (kayitli ? cikar(oyun.id) : kaydet(oyun))}
      >
        <Ionicons
          name={kayitli ? 'bookmark' : 'bookmark-outline'}
          size={22}
          color="#FFFFFF"
        />
        <Text style={styles.dugmeYazi}>
          {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.dugme, styles.dugmeAc]}
        activeOpacity={0.85}
        onPress={() => Linking.openURL(oyun.game_url)}
      >
        <Ionicons name="rocket" size={22} color="#FFFFFF" />
        <Text style={styles.dugmeYazi}>Oyun sayfasını aç</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  sayfa: { flex: 1, backgroundColor: '#FFF9EB' },
  container: { padding: 16, paddingBottom: 28 },
  resimCercesi: {
    borderRadius: 22,
    borderWidth: 3,
    borderColor: '#FFD166',
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    elevation: 4,
  },
  resim: { width: '100%', height: 210 },
  baslik: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1D3557',
    marginTop: 14,
    marginBottom: 10,
  },
  kart: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#FFE8A3',
    padding: 14,
    marginBottom: 12,
    elevation: 2,
  },
  aciklama: {
    fontSize: 15,
    color: '#334155',
    lineHeight: 22,
    fontWeight: '500',
  },
  bilgiSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  bilgi: {
    fontSize: 14,
    color: '#1D3557',
    fontWeight: '700',
    marginLeft: 10,
  },
  dugme: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 18,
    marginTop: 10,
    borderBottomWidth: 4,
    elevation: 3,
  },
  dugmeKaydet: {
    backgroundColor: '#10B981',
    borderBottomColor: '#059669',
  },
  dugmeCikar: {
    backgroundColor: '#64748B',
    borderBottomColor: '#475569',
  },
  dugmeAc: {
    backgroundColor: '#FF5A5F',
    borderBottomColor: '#E11D48',
  },
  dugmeYazi: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginLeft: 8,
  },
});
