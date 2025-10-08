import { useState } from "react"
import {router} from 'expo-router'
import {getUsers} from './utils/storage'
import { View,TextInput,Button,Text ,StyleSheet} from "react-native"


export default function Login(params) {

  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')

  async function handleLogin() {
    const users = await getUsers();
    const user = users.find(u=> u.email === email && u.password === password)
    if (user) {
      router.replace('screens/dashboard')
    }else{
      alert('Email ou senhas incorretos')
    }
  }

  return(
    <View style={styles.container}>
      <Text>Login</Text>

      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail}/>
      <TextInput style={styles.input} placeholder="Senha" value={password} onChangeText={setPassword}secureTextEntry/>

      <Button title="Entrar" onPress={handleLogin} />

      <Text onPress={()=> router.push('screens/cadastro')}>
        Não tem cadastro? Cadastre-se
      </Text>


    </View>
  )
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

