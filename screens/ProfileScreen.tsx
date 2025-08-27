import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {
  Ionicons,
  MaterialIcons,
  FontAwesome5,
  Feather,
  Entypo,
  FontAwesome,
} from '@expo/vector-icons';

type MenuItemProps = {
  icon: 'notifications' | 'book' | 'users' | 'settings' | 'star' | 'history' | 'bookmark';
  label: string;
  onPress?: () => void;
};

const MenuItem = ({ icon, label, onPress }: MenuItemProps) => {
  const iconMap = {
    notifications: <Ionicons name="notifications-outline" size={22} color="#333" />,
    book: <Feather name="book-open" size={22} color="#333" />,
    users: <Feather name="users" size={22} color="#333" />,
    settings: <Feather name="settings" size={22} color="#333" />,
    star: <Feather name="star" size={22} color="#333" />,
    history: <Feather name="clock" size={22} color="#333" />,
    bookmark: <Feather name="bookmark" size={22} color="#333" />,
  };

  return (
    <TouchableOpacity 
      style={styles.menuItem} 
      activeOpacity={0.7}
      onPress={onPress}
    >
      <View style={styles.menuLeft}>
        {iconMap[icon]}
        <Text style={styles.menuLabel}>{label}</Text>
      </View>
      <Entypo name="chevron-right" size={20} color="#999" />
    </TouchableOpacity>
  );
};

export default function ProfileScreen() {
  const handleLogout = () => {
    // Add Firebase logout logic or redirect here if needed
    console.log('Logout Pressed');
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Image 
          source={require('../assets/user.png')} 
          style={styles.avatar} 
          accessibilityLabel="User profile picture"
        />
        <View>
          <Text style={styles.username}>Guest User</Text>
          <Text style={styles.email}>No email available</Text>
        </View>
      </View>

      {/* Stats Card */}
      <View style={styles.statsCard}>
        <View style={styles.statBox}>
          <FontAwesome name="cutlery" size={24} color="#654321" />
          <Text style={styles.statLabel}>My Recipes</Text>
          <Text style={styles.statValue}>23</Text>
        </View>
        <View style={styles.statBox}>
          <Ionicons name="restaurant-outline" size={24} color="#654321" />
          <Text style={styles.statLabel}>Diet Plans</Text>
          <Text style={styles.statValue}>8 / 203</Text>
        </View>
        <View style={styles.statBox}>
          <MaterialIcons name="calendar-today" size={24} color="#654321" />
          <Text style={styles.statLabel}>Days Followed</Text>
          <Text style={styles.statValue}>0 days</Text>
        </View>
      </View>

      {/* Menu Options */}
      <View style={styles.menu}>
        <MenuItem icon="notifications" label="Notifications" />
        <MenuItem icon="book" label="My Recipes" />
        <MenuItem icon="users" label="Community" />
        <MenuItem icon="settings" label="Settings" />
        <MenuItem icon="star" label="Interests" />
        <MenuItem icon="history" label="History" />
        <MenuItem 
          icon="bookmark" 
          label="Logout" 
          onPress={handleLogout}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 25,
    backgroundColor: 'rgba(245, 222, 179, 0.4)',
    borderRadius: 20,
    paddingHorizontal: 15,
    marginTop: 20,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 15,
    borderWidth: 2,
    borderColor: '#ddd',
  },
  username: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  email: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  statsCard: {
    backgroundColor: '#fefefe',
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#ccc',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statLabel: {
    marginTop: 6,
    fontSize: 14,
    color: '#555',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
    color: '#222',
  },
  menu: {
    marginTop: 10,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  menuLabel: {
    fontSize: 16,
    marginLeft: 10,
    color: '#333',
  },
});
