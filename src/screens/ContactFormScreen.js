import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Alert, Text } from "react-native";
import axios from "axios";

const API_URL = "http://localhost:3000/clientes"; // web

export default function ContactFormScreen({ route, navigation }) {
  const contato = route.params?.contato;
  const [nome, setNome] = useState(contato ? contato.nome : "");
  const [email, setEmail] = useState(contato ? contato.email : "");
  const [telefone, setTelefone] = useState(contato ? contato.telefone : "");

  function salvar() {
    if (!nome || !email || !telefone) {
      return Alert.alert("Erro", "Preencha todos os campos");
    }

    const request = contato
      ? axios.put(`${API_URL}/${contato.id}`, { nome, email, telefone })
      : axios.post(API_URL, { nome, email, telefone });

    request
      .then(() => {
        Alert.alert(contato ? "Alterado com sucesso!" : "Cadastrado com sucesso!");
        navigation.goBack();
      })
      .catch(() => Alert.alert("Erro", "Não foi possível salvar o contato"));
  }

  function excluir() {
    if (!contato) return;

    axios.delete(`${API_URL}/${contato.id}`)
      .then(() => {
        Alert.alert("Contato excluído!");
        navigation.goBack();
      })
      .catch(() => Alert.alert("Erro", "Não foi possível excluir o contato"));
  }

  return (
    <View style={{ padding: 20, marginTop: 60 }}>
      <TextInput placeholder="Nome" value={nome} onChangeText={setNome}
        style={{ borderBottomWidth: 1, marginBottom: 20 }} />

      <TextInput placeholder="Email" value={email} onChangeText={setEmail}
        style={{ borderBottomWidth: 1, marginBottom: 20 }} />

      <TextInput placeholder="Telefone" value={telefone} onChangeText={setTelefone}
        style={{ borderBottomWidth: 1, marginBottom: 20 }} />

      <TouchableOpacity onPress={salvar}
        style={{ backgroundColor: "#28a745", padding: 15 }}>
        <Text style={{ color: "#fff", textAlign: "center" }}>
          {contato ? "Salvar Alterações" : "Cadastrar"}
        </Text>
      </TouchableOpacity>

      {contato && (
        <TouchableOpacity onPress={excluir}
          style={{ backgroundColor: "red", padding: 15, marginTop: 15 }}>
          <Text style={{ color: "#fff", textAlign: "center" }}>Excluir</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
