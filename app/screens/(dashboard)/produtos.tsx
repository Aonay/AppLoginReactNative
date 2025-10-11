import { useEffect, useState } from "react";
import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet, FlatList, Button, SafeAreaView } from "react-native";
import { getLoggedInEmail, findUserByEmail, clearLoggedIn } from '../../utils/storage';
import { router, usePathname } from "expo-router";
import ProductCard from "../../components/ProductCard";
import AsyncStorage from "@react-native-async-storage/async-storage";


export default function Produtos() {
  const [nomeUsuario, setNomeUsuario] = useState('')
  const [produtosApi, setProdutosApi] = useState([])
  const [Loading, setLoading] = useState(true)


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

  async function carregarProdutosApi() {
    try {
      setLoading(true)
      const res = await fetch('https://fakestoreapi.com/products')
      const data = await res.json()
      setProdutosApi(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function abrirDetalhes(produto) {
    await AsyncStorage.setItem('produtoSelecionado', JSON.stringify(produto))
    router.push('screens/detalhes')
  }

  useEffect(() => {
    carregarUsuario()
    carregarProdutosApi()
  }, [])

  async function handleLogout() {
    await clearLoggedIn()
    router.replace('screens/login')
  }




  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Bem Vindo {nomeUsuario}</Text>
      </View>
      <Button title="Sair" onPress={handleLogout} />
      <Text style={styles.welcome}>Catalogo de Produtos</Text>


      <FlatList
        data={produtosApi}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <ProductCard
            produto={item}
            onPress={()=> abrirDetalhes(item)} />
        )}
        contentContainerStyle={{padding:12}}
      />
      <StatusBar style="auto" />
    </SafeAreaView>

  )
}

const styles = StyleSheet.create({
  header: {
    padding: 12,
    borderBottomWidth: 1,
    borderBlockColor: '#eee'
  },
  welcome: {
    fontSize: 20
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }

})