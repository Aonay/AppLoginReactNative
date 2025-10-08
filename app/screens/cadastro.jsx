import React, { useState } from 'react';
import { View, TextInput, Button,StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { addUser } from '../utils/storage';

export default function Cadastro() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleRegister() {
    try {
      await addUser({ name, email, password });
      alert('Cadastro realizado com sucesso!');
      router.push('/'); // volta para login
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Nome" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Senha" value={password} onChangeText={setPassword} secureTextEntry />
      <Button title="Cadastrar" onPress={handleRegister} />
    </View>
  );
}
const styles = StyleSheet.create({
   container:{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      gap: 10
   },
   input:{
      borderWidth: 1,
      padding: 10
   },

})