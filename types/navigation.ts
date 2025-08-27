import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CompositeScreenProps } from '@react-navigation/native';

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  MainTabs: undefined; 
};

export type MainTabParamList = {
  Home: undefined;
  Menu: undefined;
  Add: undefined;
  Favorites: undefined;
  Profile: undefined;
};

// App-specific user type
export type AppUser = {
  email: string;
  displayName?: string;
  photoURL?: string;
};

// Screen props
export type SplashScreenProps = NativeStackScreenProps<RootStackParamList, 'Splash'>;
export type LoginScreenProps = NativeStackScreenProps<RootStackParamList, 'Login'> & {
  setUser: (user: AppUser | null) => void;
};
export type HomeScreenProps = BottomTabScreenProps<MainTabParamList, 'Home'>;
export type MenuScreenProps = BottomTabScreenProps<MainTabParamList, 'Menu'>;
export type AddRecipeScreenProps = BottomTabScreenProps<MainTabParamList, 'Add'>;
export type FavoritesScreenProps = BottomTabScreenProps<MainTabParamList, 'Favorites'>;

export type ProfileScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Profile'>,
  NativeStackScreenProps<RootStackParamList>
> & {
  user: AppUser | null;
  setUser: (user: AppUser | null) => void;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}