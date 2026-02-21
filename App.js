import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ImageBackground, Image } from 'react-native';


export default function App() {
  const [email, setEmail] = useState();
  const [senha, setSenha] = useState();

  const realizarLogin = () => {
    if (!email || !senha) {
      Alert.alert("Preencha todos os campos para fazer o login!")
    } else {
      if (!email.includes('@') || !email.includes('.')) {
        Alert.alert("Coloque um email válido!")
      } else {
        Alert.alert('Bem vindo(a) ' + email)
      }
    }
  }
  return (
    <ImageBackground
      source={require('./assets/Roblox+Background.jpg')}
      resizeMode="cover"
      style={styles.fundo}>
      <View style={styles.container}>
        <Image source={require('./assets/1012185.png')}
          resizeMode="contain"
          style={styles.logo}
        />
        <Text style={styles.subTitulo}>Bem vindo de volta!</Text>
        <TextInput
          placeholder="Digite seu e-mail"
          placeholderTextColor="#ffff"
          style={styles.input}
          keyboardType='email-address'
          onChangeText={setEmail}
        />

        <TextInput
          placeholder='Digite sua senha'
          placeholderTextColor="#ffff"
          style={styles.input}
          secureTextEntry={true}
          onChangeText={setSenha}
        />

        <TouchableOpacity
          style={styles.botao}
          onPress={realizarLogin}>
          <Text style={styles.textoBotao}>Confirmar</Text>
        </TouchableOpacity>

        <Text style={styles.forgotPasswd}>Esqueci minha senha</Text>

        <Text style={styles.login}>
          Não tem conta?{"  "}
          <Text style={styles.cadastro}>Cadastrar-se</Text>
        </Text>

      </View>
    </ImageBackground>
  )

}

const styles = StyleSheet.create({
  container: {
    width: '70%',
    height: '50%',
    justifyContent: 'center',
    padding: 20,
    borderRadius: 20,
    backgroundColor: 'rgb(48, 48, 48)'
  },

  fundo: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
    alignItems: 'center'
  },
  forgotPasswd: {
    fontWeight: 'bold',
    paddingTop: 10,
    color: '#00b7ff',
    textDecorationLine: 'underline',
    textAlign: 'center'
  },
  logo: {
    marginTop: -10,
    width: '100%',
    height: '20%'
  },
  subTitulo: {
    fontSize: 15,
    fontWeight: '900',
    marginBottom: 40,
    textAlign: 'center',
    color: '#b0b0b0'
  },
  input: {
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 1,
    borderBlockColor: '#ffffff',
    color: '#ffffff',
    marginBottom: 20,
    padding: 15,
    borderRadius: 5
  },
  botao: {
    backgroundColor: '#0088ff',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center'
  },
  textoBotao: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 15
  },
  login: {
    textAlign: 'center',
    marginTop: 25,
    color: '#ffff'
  },
  cadastro: {
    fontWeight: 'bold',
    paddingTop: 10,
    color: '#00b7ff',
    textDecorationLine: 'underline',
  }

})