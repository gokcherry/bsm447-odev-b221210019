import { View, Text, StyleSheet } from 'react-native';

export default function DetayScreen({ route }) {
  const { oyun } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Detay ekranı</Text>
      <Text>{oyun.title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 18, marginBottom: 12 },
});