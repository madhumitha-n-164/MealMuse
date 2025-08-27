import React, { useState, Dispatch, SetStateAction } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Image, Keyboard, TouchableWithoutFeedback, Alert
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'> & {
  setUser?: Dispatch<SetStateAction<unknown | null>>;
};

export default function LoginScreen({ setUser }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Missing Fields', 'Please enter both email and password.');
      return;
    }

    setUser?.({ email });
  };

  const handleGoogleLogin = () => {
    setUser?.({ email: 'google-user@example.com' });
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={styles.title}>MealMuse</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <View style={styles.dividerContainer}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.dividerLine} />
        </View>

        <TouchableOpacity style={styles.googleButton} onPress={handleGoogleLogin}>
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png' }}
            style={styles.googleIcon}
          />
          <Text style={styles.googleButtonText}>Continue with Google</Text>
        </TouchableOpacity>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#EDE7F6', padding: 20 },
  title: { fontSize: 36, fontWeight: 'bold', marginBottom: 40, color: '#5E35B1' },
  input: {
    width: '100%', height: 50, backgroundColor: 'white', borderRadius: 10,
    paddingHorizontal: 15, marginBottom: 15, fontSize: 16,
    borderWidth: 1, borderColor: '#D1C4E9', elevation: 1,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 3, shadowOffset: { width: 0, height: 1 },
  },
  loginButton: {
    width: '100%', height: 50, backgroundColor: '#5E35B1', borderRadius: 10,
    justifyContent: 'center', alignItems: 'center', marginTop: 10, elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 3, shadowOffset: { width: 0, height: 2 },
  },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 25, width: '100%' },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#B39DDB' },
  dividerText: { marginHorizontal: 10, color: '#5E35B1', fontWeight: 'bold' },
  googleButton: {
    width: '100%', height: 50, backgroundColor: 'white', borderRadius: 10,
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: '#D1C4E9', elevation: 1,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 3, shadowOffset: { width: 0, height: 1 },
  },
  googleIcon: { width: 24, height: 24, marginRight: 10 },
  googleButtonText: { color: '#5E35B1', fontSize: 16, fontWeight: 'bold' },
});
