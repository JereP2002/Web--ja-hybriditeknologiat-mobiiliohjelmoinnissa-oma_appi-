import { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import { Button, Card, Text, ActivityIndicator, Divider } from 'react-native-paper';

interface FoxResponse {
  image: string;
  link: string;
}

const FoxScreen = () => {
  const [fox, setFox] = useState<FoxResponse | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchNewFox = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://randomfox.ca/floof/');
      const data: FoxResponse = await response.json();
      setFox(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNewFox();
  }, []);

  const addToFavorites = () => {
    if (fox && !favorites.includes(fox.image)) {
      setFavorites([fox.image, ...favorites]);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>Kettugalleria</Text>

      <Card style={styles.card}>
        <Card.Title title="Satunnainen kettu" subtitle="Haku randomfox.ca API:sta" />
        <Card.Content>
          {loading ? (
            <ActivityIndicator animating={true} style={styles.loader} />
          ) : (
            fox && <Card.Cover source={{ uri: fox.image }} style={styles.image} />
          )}
        </Card.Content>
        <Card.Actions>
          <Button onPress={fetchNewFox} disabled={loading}>Hae uusi</Button>
          <Button mode="contained" onPress={addToFavorites} disabled={!fox || loading}>
            Tallenna
          </Button>
        </Card.Actions>
      </Card>

      <Divider style={styles.divider} />

      <Text variant="titleLarge" style={styles.subtitle}>Suosikit ({favorites.length})</Text>
      <View style={styles.grid}>
        {favorites.map((url, index) => (
          <Image key={index} source={{ uri: url }} style={styles.thumbnail} />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  title: { textAlign: 'center', marginBottom: 20, fontWeight: 'bold' },
  subtitle: { marginBottom: 10 },
  card: { marginBottom: 20, elevation: 4 },
  loader: { height: 250, justifyContent: 'center' },
  image: { height: 250 },
  divider: { marginVertical: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, paddingBottom: 40 },
  thumbnail: { width: 100, height: 100, borderRadius: 8 }
});

export default FoxScreen;