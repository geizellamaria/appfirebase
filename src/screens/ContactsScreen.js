import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Alert } from "react-native";
import axios from "axios";
import { auth } from "../firebaseConfig";
import { signOut } from "firebase/auth";

const API_URL = "http://localhost:3000/clientes"; // web

export default function ContactsScreen({ navigation }) {
  const [contatos, setContatos] = useState([]);

  function carregarContatos() {
    axios.get(API_URL)
      .then(res => setContatos(res.data))
      .catch(() => Alert.alert("Erro", "Não foi possível carregar os contatos"));
  }

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", carregarContatos);
    return unsubscribe;
  }, [navigation]);

  function fazerLogout() {
    signOut(auth)
      .then(() => navigation.replace("Login"))
      .catch(() => Alert.alert("Erro", "Não foi possível sair"));
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={contatos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate("ContactForm", { contato: item })}>
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.nome}</Text>
            <Text>{item.telefone}</Text>
            <Text>{item.email}</Text>
            <View style={{ height: 1, backgroundColor: "#ccc", marginVertical: 10 }} />
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity onPress={() => navigation.navigate("ContactForm")}
        style={{ backgroundColor: "#007bff", padding: 15 }}>
        <Text style={{ color: "#fff", textAlign: "center" }}>Adicionar Contato</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={fazerLogout}
        style={{ backgroundColor: "red", padding: 15, marginTop: 10 }}>
        <Text style={{ color: "#fff", textAlign: "center" }}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}
