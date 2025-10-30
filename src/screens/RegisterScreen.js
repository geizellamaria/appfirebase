import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { auth } from "../firebaseConfig";
import { createUserWithEmailAndPassword } from "firebase/auth";

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function cadastrar() {
    createUserWithEmailAndPassword(auth, email, senha)
      .then(() => {
        Alert.alert("Sucesso!", "Usuário cadastrado.");
        navigation.goBack();
      })
      .catch(() => Alert.alert("Erro", "Não foi possível cadastrar"));
  }

  return (
    <View style={{ padding: 20, marginTop: 100 }}>
      <Text style={{ fontSize: 28, marginBottom: 20, fontWeight: "bold" }}>Cadastro</Text>

      <TextInput placeholder="Email" value={email} onChangeText={setEmail}
        style={{ borderBottomWidth: 1, marginBottom: 20 }} />

      <TextInput placeholder="Senha" secureTextEntry value={senha} onChangeText={setSenha}
        style={{ borderBottomWidth: 1, marginBottom: 20 }} />

      <TouchableOpacity onPress={cadastrar} style={{ backgroundColor: "#28a745", padding: 15 }}>
        <Text style={{ color: "#fff", textAlign: "center" }}>Cadastrar</Text>
      </TouchableOpacity>
    </View>
  );
}
