import { Image, Text, TouchableOpacity, View } from "react-native";


export default function ProductCard({produto, onPress}){
  return(
    <TouchableOpacity onPress={onPress}>
      <Image source={{uri: produto.image}} />
      <View>
        <Text> {produto.title} </Text>
        <Text> {produto.price} </Text>
      </View>
    </TouchableOpacity>
  )
}