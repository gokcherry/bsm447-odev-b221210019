import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useKayitlar } from '../KayitContext';

export default function KaydedilenlerScreen({ navigation }) {
  const { kayitlar } = useKayitlar();

  // Hiç kayıt yoksa
  if (kayitlar.length === 0) {
    return (
      <View style={styles.ortala}>
        <View style={styles.bosDaire}>
          <Ionicons name="trophy" size={52} color="#FF5A5F" />
        </View>
        <Text style={styles.bos}>Henüz kayıt yok</Text>
        <Text style={styles.bosAlt}>
          Favori yarış oyunlarını kaydedince burada görünecek! 🏎️
        </Text>
      </View>
    );
  }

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
        <Text style={styles.altYazi}>⭐ Favori yarış oyunu</Text>
      </View>
      <Ionicons name="chevron-forward-circle" size={26} color="#FFD166" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.sayfa}>
      <FlatList
        data={kayitlar}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listeIcerik}
      />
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
    paddingHorizontal: 32,
  },
  bosDaire: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFE8A3',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#FFD166',
  },
  bos: { fontSize: 20, fontWeight: '800', color: '#1D3557' },
  bosAlt: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    fontWeight: '600',
  },
  listeIcerik: { paddingHorizontal: 12, paddingVertical: 10 },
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
    width: 104,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#E2E8F0',
  },
  bilgi: { flex: 1, marginLeft: 12, marginRight: 6 },
  baslik: { fontSize: 16, fontWeight: '800', color: '#1D3557' },
  altYazi: { fontSize: 12, color: '#F97316', fontWeight: '700', marginTop: 4 },
});
