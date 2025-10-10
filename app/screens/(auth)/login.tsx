import { useState } from "react"
import { router } from 'expo-router'
import { findUserByEmail, setLoggedInEmail } from '../../utils/storage'
import { View, TextInput, Button, Text, StyleSheet, KeyboardAvoidingView } from "react-native"


export default function Login() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleLogin() {
    if (!email || !password) {
      alert("Erro, preencha email e senha")
      return
    }

    // const users = await getUsers();
    // const user = users.find(u=> u.email === email && u.password === password)

    const user = await findUserByEmail(email)

    if (!user) {
      alert('Email ou senhas incorretos')
      return
    }

    if (user.password === password) {
      await setLoggedInEmail(email)
      router.replace('screens/produtos')
    } else {
      alert('Email ou senhas incorretos')
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <KeyboardAvoidingView behavior="padding" style={{width:'70%'}}>
        <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
        <TextInput style={styles.input} placeholder="Senha" value={password} onChangeText={setPassword} secureTextEntry />

        <Button title="Entrar" onPress={handleLogin} />
      </KeyboardAvoidingView>



      <Text style={styles.link} onPress={() => router.push('screens/cadastro')}>
        Não tem cadastro? Cadastre-se
      </Text>


    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    padding: 10,
    width:'100%',
    borderColor: '#ccc',
    marginBottom: 12,
    borderRadius: 6,
  },
  link: {
    color: 'blue',
  }

})

