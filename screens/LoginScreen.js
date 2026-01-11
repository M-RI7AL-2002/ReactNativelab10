// screens/LoginScreen.js
import React, { useState } from 'react';
import { ScrollView, Text, TextInput, StyleSheet } from 'react-native';

export default function LoginScreen() {
  const [email, onChangeEmail] = useState('');
  const [password, onChangePassword] = useState('');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.headerText}>SALAM</Text>
      <Text style={styles.regularText}>LOG in</Text>
<Text style={styles.regularText}>TOTO</Text>
      <TextInput
        style={styles.inputBox}
        value={email}
        onChangeText={onChangeEmail}
        placeholder="Email"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.inputBox}
        value={password}
        onChangeText={onChangePassword}
        placeholder="Password"
        secureTextEntry={true}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#1F2937',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 40,
  },
  headerText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#EDEFEE',
    textAlign: 'center',
    marginBottom: 16,
  },
  regularText: {
    fontSize: 20,
    color: '#EDEFEE',
    textAlign: 'center',
    marginBottom: 24,
  },
  inputBox: {
    height: 40,
    marginVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#EDEFEE',
    borderRadius: 8,
    fontSize: 18,
    backgroundColor: '#FFFFFF',
    color: '#000000',
  },
});
