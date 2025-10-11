import { router, Stack } from "expo-router";
import { StyleSheet, Text, View,Button } from "react-native";
import { clearLoggedIn, findUserByEmail, getLoggedInEmail } from "../../utils/storage";
import { useEffect, useState } from "react";


export default function Layout() {
  const [nomeUsuario, setNomeUsuario] = useState('')

  //aqui estou pegando o email do usuario que salvei ao logar
  async function carregarUsuario() {
    const email = await getLoggedInEmail();
    if (!email) {
      router.replace('screens/login')
      return
    }

    // aqui procurso os dados do usuario salvos no asyncstorage pelo email se encontrar seta o nome
    const user = await findUserByEmail(email)
    setNomeUsuario(user ? user.name : 'Usuario')

  }
  async function handleLogout() {
      await clearLoggedIn()
      router.replace('screens/login')
    }

  useEffect(()=>{
    carregarUsuario()
  },[])
    
  return(
    <View style={styles.container} >
      {/* Header Fixo */}
      <View style={styles.header} >
        <Text style={styles.headerText} >🛒 Bem vindo {nomeUsuario}</Text>
         <Button title="Sair" onPress={handleLogout} />
      </View>

      {/* Telas de Conteudo */}
      <View style={styles.conteudo} >
        <Stack />
      </View>

      {/* Footer Fixo */}
      <View style={styles.footer} >
        <Text style={styles.footerText} >© 2025 - Desenvolvido por Alan Matias</Text>
      </View>

    </View>
  )
}

const styles = StyleSheet.create({
  container:{flex:1},
  header:{
    backgroundColor:'#4A90E2',
    padding:15,
    flexDirection:'row', 
    alignItems:"center", 
    justifyContent:'space-between'},

  headerText:{
    color:'white',
    fontSize:18,
    fontWeight:'bold'},

  conteudo:{
    flex:1,
    backgroundColor:'#fff'},

  footer:{
    backgroundColor:'#f2f2f2',
    padding:10,
    alignItems:'center',
    borderTopWidth:1,
    borderTopColor:'#ccc'},

  footerText:{
    color:'#333',
    fontSize:12,
    
  },
})