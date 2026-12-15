import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const API_URL = 'https://www.freetogame.com/api/games?category=racing';

export default function ListeScreen({ navigation }) {
  const [oyunlar, setOyunlar] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [arama, setArama] = useState('');

  // Ekran ilk açıldığında bir kez API'den veriyi çek
  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => {
        // Çıkış tarihine göre yeniden eskiye sırala
        const sirali = [...data].sort((a, b) =>
          b.release_date.localeCompare(a.release_date)
        );
        setOyunlar(sirali);
        setYukleniyor(false);
      })
      .catch((error) => {
        console.log('Veri çekilemedi:', error);
        setYukleniyor(false);
      });
  }, []);

  // Arama: büyük/küçük harfe duyarsız
  const gosterilen = oyunlar.filter((oyun) =>
    oyun.title.toLowerCase().includes(arama.toLowerCase())
  );

  // Platform rozeti: "PC (Windows)" -> PC, "Web Browser" -> Tarayıcı
  const platformEtiketi = (platform) => {
    if (platform.includes('PC') && platform.includes('Web')) return 'PC / Tarayıcı';
    if (platform.includes('Web')) return 'Tarayıcı';
    return 'PC';
  };

  // Platforma göre canlı rozet rengi
  const platformRengi = (platform) => {
    if (platform.includes('PC') && platform.includes('Web')) return '#F97316';
    if (platform.includes('Web')) return '#8B5CF6';
    return '#0EA5E9';
  };

  // Listedeki her kart
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.kart}
      activeOpacity={0.85}
      onPress={() => navigation.navigate('Detay', { oyun: item })}
    >
      <Image source={{ uri: item.thumbnail }} style={styles.resim} />
      <View style={styles.bilgi}>
        <Text style={styles.baslik} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.tur}>
          🎮 {item.genre} · {item.release_date.slice(0, 4)}
        </Text>
        <View
          style={[
            styles.rozet,
            { backgroundColor: platformRengi(item.platform) },
          ]}
        >
          <Text style={styles.rozetYazi}>{platformEtiketi(item.platform)}</Text>
        </View>
      </View>
      <Ionicons name="chevron-forward-circle" size={26} color="#FFD166" />
    </TouchableOpacity>
  );

  if (yukleniyor) {
    return (
      <View style={styles.ortala}>
        <ActivityIndicator size="large" color="#FF5A5F" />
        <Text style={styles.yukleniyorYazi}>Yarış oyunları hazırlanıyor… 🏎️</Text>
      </View>
    );
  }

  return (
    <View style={styles.sayfa}>
      <View style={styles.aramaKutusu}>
        <Ionicons name="search" size={20} color="#FF5A5F" />
        <TextInput
          style={styles.arama}
          placeholder="Oyun ara…"
          placeholderTextColor="#94A3B8"
          value={arama}
          onChangeText={setArama}
        />
      </View>
      <FlatList
        data={gosterilen}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listeIcerik}
      />
      <Text style={styles.atif}>Veri: FreeToGame.com</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  sayfa: { flex: 1, backgroundColor: '#FFF9EB' },
  ortala: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF9EB',
  },
  yukleniyorYazi: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '700',
    color: '#1D3557',
  },
  aramaKutusu: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 14,
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 2,
    borderColor: '#FFD166',
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    elevation: 2,
  },
  arama: {
    flex: 1,
    marginLeft: 8,
    fontSize: 15,
    color: '#1D3557',
    fontWeight: '600',
  },
  listeIcerik: { paddingHorizontal: 12, paddingBottom: 10 },
  kart: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginVertical: 6,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#FFE8A3',
    backgroundColor: '#FFFFFF',
    elevation: 3,
    shadowColor: '#1D3557',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  resim: {
    width: 108,
    height: 64,
    borderRadius: 12,
    backgroundColor: '#E2E8F0',
  },
  bilgi: { flex: 1, marginLeft: 12, marginRight: 6 },
  baslik: { fontSize: 16, fontWeight: '800', color: '#1D3557' },
  tur: { fontSize: 13, color: '#64748B', marginTop: 3, fontWeight: '600' },
  rozet: {
    alignSelf: 'flex-start',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginTop: 6,
  },
  rozetYazi: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  atif: {
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    paddingVertical: 6,
    backgroundColor: '#FFF3CC',
    borderTopWidth: 1,
    borderTopColor: '#FFE08A',
  },
});
