import { useState } from "react";
import { View,Text,StyleSheet } from "react-native";
import {getLoggedInEmail,findUserByEmail,clearLoggedIn} from '../../utils/storage'
import { router } from "expo-router";


export default function Produtos() {
  const [nomeUsuario, setNomeUsuario] = useState('')
  const [produtosApi, setProdutosApi] = useState([])
  const [Loading, setLoading] = useState(true)


//aqui estou pegando o email do usuario que salvei ao logar
  async function carregarUsuario() {
    const email = await getLoggedInEmail();
    if(!email){
      router.replace('screens/login')
      return
    }

// aqui procurso os dados do usuario salvos no asyncstorage pelo email se encontrar seta o nome
    const user = await findUserByEmail(email)
    setNomeUsuario(user? user.name:'Usuario')
    
  }

  async function carregarProdutosApi() {
    try{
      setLoading(true)
      const res = await fetch('https://fakestoreapi.com/products')
      const data = await res.json()
      setProdutosApi(data)
    }catch(err){
      console.error(err)
    }finally{
      setLoading(false)
    }
  }




  return(
    <View style={styles.container}>
      <Text>Dashboard</Text>
      <Text>Usuario Logado:</Text>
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
   title:{
    fontSize:24,
    marginBottom:16,
    textAlign:'center',
   },
   input:{
      borderWidth: 1,
      padding: 10,
      borderColor: '#ccc',
      marginBottom:12,
      borderRadius:6,
   },
   link:{
    color:'blue',
   }

})