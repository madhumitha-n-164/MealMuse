import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Feather, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '../types/navigation';

type Props = BottomTabScreenProps<MainTabParamList, 'Home'>;

const MenuScreen = () => {
  const navigation = useNavigation();

  const menuItems = [
    { icon: 'leaf', label: 'Veg' },
    { icon: 'drumstick-bite', label: 'Non-Veg' },
    { icon: 'heartbeat', label: 'Diet Plan' },
    { icon: 'apple-alt', label: 'Nutrition Tracker' },
    { icon: 'robot', label: 'AI Meal Planner with Grocery List' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search for food ideas…"
          placeholderTextColor="#999"
          style={styles.searchInput}
        />
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="x" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Camera Upload */}
      <TouchableOpacity style={styles.cameraButton}>
        <Feather name="camera" size={20} color="#654321" />
        <Text style={styles.cameraText}>Image</Text>
      </TouchableOpacity>

      {/* Menu Items */}
      <View style={styles.menuList}>
        {menuItems.map((item) => (
          <TouchableOpacity key={item.label} style={styles.menuButton}>
            <FontAwesome5 name={item.icon} size={20} color="#654321" style={styles.icon} />
            <Text style={styles.menuText}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#FDFBF7',
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#aaa',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    alignItems: 'center',
    marginBottom: 15,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter',
    color: '#333',
  },
  cameraButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 20,
    marginTop: 5,
  },
  cameraText: {
    marginLeft: 8,
    fontSize: 16,
    color: '#654321',
    fontFamily: 'Inter',
  },
  menuList: {
    marginTop: 10,
    gap: 16,
  },
  menuButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 16,
    shadowColor: '#ccc',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  icon: {
    marginRight: 12,
  },
  menuText: {
    fontSize: 18,
    color: '#333',
    fontFamily: 'Inter',
  },
});

export default MenuScreen;
