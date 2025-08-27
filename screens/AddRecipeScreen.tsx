import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image
} from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';

export default function AddRecipeScreen() {
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [serves, setServes] = useState('');
  const [cookTime, setCookTime] = useState('');
  const [ingredients, setIngredients] = useState(['']);
  const [steps, setSteps] = useState(['']);
  const [imageUri, setImageUri] = useState<string | null>(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleAddIngredient = () => setIngredients([...ingredients, '']);
  const handleAddStep = () => setSteps([...steps, '']);

  return (
    <ScrollView style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchBar}>
        <TextInput placeholder="Search for food ideas…" style={styles.searchInput} />
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={24} color="gray" />
        </TouchableOpacity>
      </View>

      {/* Image Picker */}
      <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.uploadedImage} />
        ) : (
          <>
            <Feather name="camera" size={24} color="gray" />
            <Text style={styles.imageLabel}>Upload recipe photo</Text>
          </>
        )}
      </TouchableOpacity>

      {/* Title */}
      <TextInput
        style={styles.input}
        placeholder="Title: My best-ever pea soup"
        value={title}
        onChangeText={setTitle}
      />

      {/* Description */}
      <TextInput
        style={styles.textArea}
        placeholder="Recipe Description"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      {/* Serves & Cook Time */}
      <View style={styles.rowInputs}>
        <TextInput
          style={[styles.input, { flex: 1, marginRight: 5 }]}
          placeholder="Serves: 2 people"
          value={serves}
          onChangeText={setServes}
        />
        <TextInput
          style={[styles.input, { flex: 1, marginLeft: 5 }]}
          placeholder="Cook time: 1 hr 30 mins"
          value={cookTime}
          onChangeText={setCookTime}
        />
      </View>

      {/* Ingredients */}
      <Text style={styles.sectionTitle}>Ingredients</Text>
      {ingredients.map((ing, index) => (
        <TextInput
          key={index}
          style={styles.input}
          placeholder="e.g., 250g flour"
          value={ing}
          onChangeText={(text) => {
            const updated = [...ingredients];
            updated[index] = text;
            setIngredients(updated);
          }}
        />
      ))}
      <TouchableOpacity style={styles.addBtn} onPress={handleAddIngredient}>
        <Text style={styles.addBtnText}>+ Add Ingredient</Text>
      </TouchableOpacity>

      {/* Method */}
      <Text style={styles.sectionTitle}>Method</Text>
      {steps.map((step, index) => (
        <View key={index} style={styles.stepContainer}>
          <TextInput
            style={styles.textArea}
            placeholder={`Step ${index + 1}`}
            value={step}
            onChangeText={(text) => {
              const updated = [...steps];
              updated[index] = text;
              setSteps(updated);
            }}
            multiline
          />
          <TouchableOpacity onPress={pickImage} style={{ marginBottom: 10 }}>
            <Feather name="camera" size={20} color="gray" />
          </TouchableOpacity>
        </View>
      ))}
      <TouchableOpacity style={styles.addBtn} onPress={handleAddStep}>
        <Text style={styles.addBtnText}>+ Add Step</Text>
      </TouchableOpacity>

      {/* Save & Publish */}
      <View style={styles.footerButtons}>
        <TouchableOpacity style={styles.saveBtn}>
          <Text style={styles.footerText}>Save</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.publishBtn}>
          <Text style={styles.footerText}>Publish</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  searchBar: {
    flexDirection: 'row',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  searchInput: { flex: 1, height: 40 },
  imagePicker: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 20,
    marginVertical: 10,
    height: 150,
  },
  uploadedImage: { width: 150, height: 150, borderRadius: 10 },
  imageLabel: { marginTop: 5, color: 'gray' },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginVertical: 5,
  },
  textArea: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    height: 100,
    marginVertical: 5,
  },
  rowInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
  },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 15 },
  addBtn: { alignItems: 'flex-start', marginVertical: 5 },
  addBtnText: { color: '#654321', fontWeight: 'bold' },
  stepContainer: { marginVertical: 5 },
  footerButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  saveBtn: {
    backgroundColor: '#ccc',
    padding: 10,
    borderRadius: 25,
    width: 100,
    alignItems: 'center',
  },
  publishBtn: {
    backgroundColor: '#654321',
    padding: 10,
    borderRadius: 25,
    width: 100,
    alignItems: 'center',
  },
  footerText: { color: '#fff', fontWeight: 'bold' },
});
