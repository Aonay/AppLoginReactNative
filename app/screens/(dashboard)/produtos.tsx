import { View,Text,StyleSheet } from "react-native";


export default function Produtos() {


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