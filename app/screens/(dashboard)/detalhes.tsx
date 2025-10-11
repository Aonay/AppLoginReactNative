import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { View, Text, Button, ScrollView, Image, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Detalhes() {

  const [produto, setProduto] = useState(null)

  useEffect(() => {
    async function carregarProdutoSelecionado() {
      const data = await AsyncStorage.getItem('produtoSelecionado')
      setProduto(JSON.parse(data))
    }
    carregarProdutoSelecionado()
  }, [])

  if (!produto) return null

  return (
    <SafeAreaView  style={{flex:1}} >
      <ScrollView contentContainerStyle={styles.container} >
        <Image style={styles.Image} resizeMode="contain" source={{uri: produto.image}} />
        <Text style={styles.title} > {produto.title} </Text>
        <Text style={styles.category} > {produto.category} </Text>
        <Text style={styles.price} > R$ {produto.price.toFixed(2)} </Text>
        <Text style={styles.description} > {produto.description} </Text>
        
        
        <Button title="Voltar" onPress={() => router.push('screens/produtos')} />
      </ScrollView>

    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container:{padding:16, alignItems:'center'},
  Image:{width:200, height:200, marginBottom:12,},
  title:{fontSize:18,fontWeight:'bold',textAlign:'center',marginBottom:8},
  category:{fontSize:14, color:'darkcyan', marginBottom:8},
  price:{fontSize:16,fontWeight:'bold',marginBottom:8},
  description:{fontSize:14, textAlign:'justify',marginBottom:8},
})