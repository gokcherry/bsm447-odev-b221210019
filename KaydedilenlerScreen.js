import { View, Text, Button, StyleSheet } from 'react-native';

export default function ListeScreen({ navigation }) {
  // Geçici: navigasyonu denemek için örnek bir oyunla Detay'a gidiyoruz.
  // Yarın burası API'den gelen listeyle değişecek.
  const ornekOyun = { id: 0, title: 'Örnek oyun' };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Liste ekranı</Text>
      <Button
        title="Detayı dene"
        onPress={() => navigation.navigate('Detay', { oyun: ornekOyun })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 18, marginBottom: 12 },
});
