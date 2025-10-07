import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Button, TextInput } from 'react-native-web';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title} >Login</Text>
      <TextInput
        style={styles.input}
        value='email'
      />
      <TextInput
        style={styles.input}
        value='senha'
      />

      <Button
        title='Entrar'
  
      />




      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  title:{
    fontSize:25
  },
  input:{
    borderWidth: 1,
    borderRadius:5,
    padding:10,
  }
});
