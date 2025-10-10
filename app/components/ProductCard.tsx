import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";


export default function ProductCard({produto, onPress}){
  return(
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image style={styles.img} source={{uri: produto.image}} resizeMode="contain" />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}> {produto.title} </Text>
        <Text style={styles.price}> R$ {produto.price.toFixed(2)} </Text>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card:{
    flexDirection:'row',
    padding:12,
    borderRadius:8,
    backgroundColor:'#99ffcc',
    marginBottom:12,
    alignItems:'center',
    elevation:2,
  },
  img:{
    width:80,
    height:80,
    marginRight:12,
  },
  info:{
    flex:1
  },
  title:{
    fontSize:14,
    marginBottom:6

  },
  price:{
    fontSize:16,
    fontWeight:'bold',
  },
})