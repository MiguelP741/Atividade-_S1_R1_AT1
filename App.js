import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ImageBackground, Image, KeyboardAvoidingView, Platform, StatusBar } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function App() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrar, setMostrar] = useState(false)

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

      <KeyboardAvoidingView
        style={{ flex: 1, justifyContent: 'center' }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
        keyboardVerticalOffset={80}
      >
        <StatusBar barStyle="light-content" />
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

          <View style={styles.inputContainer}>
            <TextInput
              placeholder='Digite sua senha'
              placeholderTextColor="#ffff"
              style={styles.input}
              secureTextEntry={!mostrar}
              onChangeText={setSenha}
            />
            <TouchableOpacity onPress={() => setMostrar(!mostrar)} style={styles.iconButton}>
              <Ionicons name={mostrar ? 'eye-outline' : 'eye-off-outline'} color="#ffffff" size={20} />
            </TouchableOpacity>
          </View>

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
      </KeyboardAvoidingView>
    </ImageBackground >
  )

}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingHorizontal: 20,
  },
  container: {
    width: '100%',
    maxWidth: 300,      
    padding: 30,
    borderRadius: 20,
    backgroundColor: 'rgb(48, 48, 48)',
    alignSelf: 'center'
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
    width: 200,
    height: '20%'
  },
  subTitulo: {
    fontSize: 15,
    fontWeight: '900',
    marginBottom: 40,
    textAlign: 'center',
    color: '#b0b0b0'
  },
  inputContainer: {
    position: 'relative'
  },
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    backgroundColor: '#1a1a1a',
    color: "#ffff",
    borderRadius: 5,
    marginBottom: 20,
    padding: 15
  },
  iconButton: {
    position: 'absolute',
    right: 10,
    top: 15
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