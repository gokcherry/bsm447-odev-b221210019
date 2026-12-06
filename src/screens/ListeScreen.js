import { useState, useEffect } from 'react';
import {
  View,
  Text,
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

  // Ekran ilk açıldığında bir kez API'den veriyi çek
  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => {
        setOyunlar(data);
        setYukleniyor(false);
      })
      .catch((error) => {
        console.log('Veri çekilemedi:', error);
        setYukleniyor(false);
      });
  }, []);

  // Listedeki her satır
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.satir}
      onPress={() => navigation.navigate('Detay', { oyun: item })}
    >
      <Image source={{ uri: item.thumbnail }} style={styles.resim} />
      <View style={styles.bilgi}>
        <Text style={styles.baslik}>{item.title}</Text>
        <Text style={styles.tur}>{item.genre}</Text>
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
    <FlatList
      data={oyunlar}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderItem}
    />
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
});
