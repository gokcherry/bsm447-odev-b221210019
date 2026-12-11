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

  // Listedeki her satır
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.satir}
      onPress={() => navigation.navigate('Detay', { oyun: item })}
    >
      <Image source={{ uri: item.thumbnail }} style={styles.resim} />
      <View style={styles.bilgi}>
        <Text style={styles.baslik}>{item.title}</Text>
        <Text style={styles.tur}>
          {item.genre} · {item.release_date.slice(0, 4)}
        </Text>
        <View style={styles.rozet}>
          <Text style={styles.rozetYazi}>{platformEtiketi(item.platform)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (yukleniyor) {
    return (
      <View style={styles.ortala}>
        <ActivityIndicator size="large" color="tomato" />
        <Text>Yükleniyor…</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <TextInput
        style={styles.arama}
        placeholder="Oyun ara…"
        value={arama}
        onChangeText={setArama}
      />
      <FlatList
        data={gosterilen}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
      <Text style={styles.atif}>Veri: FreeToGame.com</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ortala: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
  },
  resim: { width: 100, height: 56, borderRadius: 6 },
  bilgi: { flex: 1, marginLeft: 12 },
  baslik: { fontSize: 16, fontWeight: 'bold' },
  tur: { fontSize: 13, color: 'gray', marginTop: 4 },
  arama: {
    margin: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  rozet: {
    alignSelf: 'flex-start',
    backgroundColor: 'tomato',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 4,
  },
  rozetYazi: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
  atif: {
    textAlign: 'center',
    fontSize: 12,
    color: 'gray',
    paddingVertical: 6,
    backgroundColor: '#f5f5f5',
  },
});
