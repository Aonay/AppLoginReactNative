import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Text, Button, ScrollView, Image, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Detalhes() {
  //apenas para o caso de muitos dados no params
  // const [produto, setProduto] = useState(null)
  const  { produto } = useLocalSearchParams<{produto:string}>()
  const dados = JSON.parse(produto)

  //apenas para o caso de muitos dados no params
  // useEffect(() => {
  //   async function carregarProdutoSelecionado() {
  //     const data = await AsyncStorage.getItem('produtoSelecionado')
  //     setProduto(JSON.parse(data))
  //   }
  //   carregarProdutoSelecionado()
  // }, [])

  if (!produto) return null

  return (
    <SafeAreaView  style={{flex:1}} >
      <ScrollView contentContainerStyle={styles.container} >
        <Image style={styles.Image} resizeMode="contain" source={{uri: dados.image}} />
        <Text style={styles.title} > {dados.title} </Text>
        <Text style={styles.category} > {dados.category} </Text>
        <Text style={styles.price} > R$ {dados.price.toFixed(2)} </Text>
        <Text style={styles.description} > {dados.description} </Text>
        
        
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