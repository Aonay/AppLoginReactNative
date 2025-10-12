import { useEffect, useState } from "react";
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, FlatList, SafeAreaView } from "react-native";
import { router, usePathname } from "expo-router";
import ProductCard from "../../components/ProductCard";
import AsyncStorage from "@react-native-async-storage/async-storage";


export default function Produtos() {
  const [produtosApi, setProdutosApi] = useState([])
  const [Loading, setLoading] = useState(true)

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

  // async function abrirDetalhes(produto) {
  //   await AsyncStorage.setItem('produtoSelecionado', JSON.stringify(produto))
  //   router.push('screens/detalhes')
  // }

  useEffect(() => {
    carregarProdutosApi()
  }, [])


  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={produtosApi}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            produto={item}
            onPress={()=> router.push({ pathname:'screens/detalhes', params:{produto: JSON.stringify(item)}})} />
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
    borderBlockColor: '#fff'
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