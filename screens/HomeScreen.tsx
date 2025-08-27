import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, FlatList, Modal, ImageSourcePropType } from 'react-native';
import { FontAwesome, Feather } from '@expo/vector-icons';

const slides = [
  {
    id: '1',
    image: require('../assets/pizza.jpg'),
    subtitle: 'Oven Fresh and Cozy',
    title: 'Delicious Pizza',
    author: 'Madhumitha N',
    likes: '1.6K',
  },
  {
    id: '2',
    image: require('../assets/cake.jpg'),
    subtitle: 'Oven Fresh and Cozy',
    title: 'Chocolate Cake',
    author: 'Madhumitha N',
    likes: '1.2K',
  }
];

const latestRecipes = [
  {
    id: '1',
    image: require('../assets/banana smoothie.jpg'),
    title: 'Autumn rolls with spiced peanut dip',
    time: '35 min.',
    badge: 'Vegan',
    author: 'Madhumitha N',
    likes: 391,
  },
];

export default function HomeScreen() {
  const [index, setIndex] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<ImageSourcePropType | null>(null);

  const handleNext = () => {
    setIndex((index + 1) % slides.length);
  };

  const openImage = (image: ImageSourcePropType) => {
    setSelectedImage(image);
    setModalVisible(true);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.appTitle}>MealMuse</Text>

      {/* Slide Section */}
      <View style={styles.slide}>
        <TouchableOpacity onPress={() => openImage(slides[index].image)}>
          <Image source={slides[index].image} style={styles.slideImage} />
        </TouchableOpacity>
        <View style={styles.card}>
          <Text style={styles.slideSubtitle}>{slides[index].subtitle}</Text>
          <Text style={styles.slideTitle}>{slides[index].title}</Text>
          <View style={styles.slideFooter}>
            <Text style={styles.author}>{slides[index].author}</Text>
            <View style={styles.likes}>
              <FontAwesome name="heart" size={16} color="#D2691E" />
              <Text style={styles.likeText}>{slides[index].likes}</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity onPress={handleNext} style={styles.nextButton}>
          <Feather name="chevron-right" size={28} color="#654321" />
        </TouchableOpacity>
      </View>

      {/* Latest Recipes */}
      <Text style={styles.sectionTitle}>Our Latest Recipes</Text>
      <FlatList
        horizontal
        data={latestRecipes}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.recipeCard}>
            <TouchableOpacity onPress={() => openImage(item.image)}>
              <Image source={item.image} style={styles.recipeImage} />
            </TouchableOpacity>
            <View style={styles.badges}>
              <Text style={styles.timeBadge}>{item.time}</Text>
              <Text style={styles.greenBadge}>{item.badge}</Text>
            </View>
            <Text style={styles.recipeTitle}>{item.title}</Text>
            <View style={styles.recipeFooter}>
              <Text style={styles.recipeAuthor}>👩‍🍳 {item.author}</Text>
              <TouchableOpacity style={styles.likeBtn}>
                <FontAwesome name="heart" size={14} color="white" />
                <Text style={styles.likeCount}>{item.likes}</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Fullscreen Image Modal */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalBackground}>
          <TouchableOpacity style={styles.modalContainer} onPress={() => setModalVisible(false)}>
            {selectedImage && (
              <Image source={selectedImage} style={styles.fullImage} resizeMode="contain" />
            )}
          </TouchableOpacity>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  appTitle: {
    fontSize: 30,
    fontFamily: 'PlayfairDisplay-Bold',
    textAlign: 'center',
    marginTop: 30,
    marginBottom: 2,
    color: '#654321'
  },
  slide: { marginVertical: 10, position: 'relative' },
  slideImage: { width: '100%', height: 220, borderRadius: 15 },
  card: {
    backgroundColor: '#F5F5DC',
    borderRadius: 15,
    padding: 10,
    marginTop: -30,
    elevation: 3
  },
  slideSubtitle: { color: '#aaa', fontSize: 16 },
  slideTitle: { fontSize: 22, fontFamily: 'PlayfairDisplay-Bold', color: '#222' },
  slideFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  author: { color: '#D2691E' },
  likes: { flexDirection: 'row', alignItems: 'center' },
  likeText: { marginLeft: 4, color: '#D2691E' },
  nextButton: { position: 'absolute', right: 10, top: 100 },

  sectionTitle: { fontSize: 20, fontWeight: '600', marginTop: 20, marginBottom: 10 },
  recipeCard: {
    backgroundColor: '#fefefe',
    borderRadius: 15,
    marginRight: 16,
    padding: 10,
    width: 180
  },
  recipeImage: {
    width: 160,
    height: 160,
    borderRadius: 10,
    alignSelf: 'center'
  },
  badges: { flexDirection: 'row', gap: 6, marginTop: 6 },
  timeBadge: { backgroundColor: '#eee', padding: 4, borderRadius: 12, fontSize: 12 },
  greenBadge: { backgroundColor: '#8FBC8F', color: '#fff', padding: 4, borderRadius: 12, fontSize: 12 },
  recipeTitle: { fontWeight: 'bold', fontSize: 14, marginTop: 8 },
  recipeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6
  },
  recipeAuthor: { fontSize: 12, color: '#D2691E' },
  likeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D2691E',
    padding: 4,
    borderRadius: 10
  },
  likeCount: { color: '#fff', marginLeft: 4, fontSize: 12 },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  fullImage: {
    width: '90%',
    height: '80%',
    borderRadius: 10
  }
});
 