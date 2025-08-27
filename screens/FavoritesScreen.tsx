import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  ImageSourcePropType,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

type FavoriteItem = {
  id: string;
  title: string;
  subtitle: string;
  image: ImageSourcePropType;
};

const favorites: FavoriteItem[] = [
  {
    id: '1',
    title: 'Classic Margherita Pizza',
    subtitle: 'Cheesy & crispy',
    image: require('../assets/pizza.jpg'),
  },
  {
    id: '2',
    title: 'Chocolate Lava Cake',
    subtitle: 'Rich & gooey inside',
    image: require('../assets/cake.jpg'),
  },
 
];

export default function FavoritesScreen() {
  const renderItem = ({ item }: { item: FavoriteItem }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
      </View>
      <TouchableOpacity style={styles.heartIcon}>
        <FontAwesome name="heart" size={20} color="#D2691E" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Your Favorite Picks</Text>
      <FlatList
        data={favorites}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 30 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  heading: {
    fontSize: 22,
    fontFamily: 'PlayfairDisplay-Bold',
    marginBottom: 16,
    color: '#654321',
    textAlign: 'center',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fdf6ee',
    borderRadius: 15,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  image: {
    width: 100,
    height: 100,
    resizeMode: 'cover',
  },
  textContainer: {
    flex: 1,
    padding: 10,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontFamily: 'PlayfairDisplay-Bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  heartIcon: {
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    width: 50,
  },
});
