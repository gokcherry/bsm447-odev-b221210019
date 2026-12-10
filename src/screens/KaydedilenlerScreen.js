import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useKayitlar } from '../KayitContext';

export default function KaydedilenlerScreen({ navigation }) {
  const { kayitlar } = useKayitlar();

  // Hiç kayıt yoksa
  if (kayitlar.length === 0) {
    return (
      <View style={styles.ortala}>
        <Text style={styles.bos}>Henüz kayıt yok</Text>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.satir}
      onPress={() => navigation.navigate('Detay', { oyun: item })}
    >
      <Image source={{ uri: item.thumbnail }} style={styles.resim} />
      <Text style={styles.baslik}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={kayitlar}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderItem}
    />
  );
}

const styles = StyleSheet.create({
  ortala: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  bos: { fontSize: 16, color: 'gray' },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
  },
  resim: { width: 100, height: 56, borderRadius: 6 },
  baslik: { flex: 1, marginLeft: 12, fontSize: 16, fontWeight: 'bold' },
});
