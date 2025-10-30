import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, SafeAreaView } from "react-native";
import { auth } from "../firebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function logar() {
    if (!email || !senha) {
      return Alert.alert("Erro", "Preencha todos os campos");
    }

    signInWithEmailAndPassword(auth, email, senha)
      .then(() => {
        console.log("Login realizado com sucesso!");
        // Replace para não voltar para a tela de login
        navigation.replace("Contacts");
      })
      .catch((error) => {
        console.log("Erro de login:", error);       // log detalhado no console
        Alert.alert("Erro", error.message);         // mensagem amigável na tela
      });
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ padding: 20, marginTop: 100 }}>
        <Text style={{ fontSize: 28, marginBottom: 20, fontWeight: "bold" }}>Login</Text>

        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          style={{ borderBottomWidth: 1, marginBottom: 20 }}
        />

        <TextInput
          placeholder="Senha"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
          style={{ borderBottomWidth: 1, marginBottom: 20 }}
        />

        <TouchableOpacity
          onPress={logar}
          style={{ backgroundColor: "#007bff", padding: 15 }}
        >
          <Text style={{ color: "#fff", textAlign: "center" }}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Register")}>
          <Text style={{ marginTop: 15, textAlign: "center" }}>Criar conta</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
