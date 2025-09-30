import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

export default function AtendimentoDetalhe({ route, navigation }) {
  const { atendimento, setAtendimentos } = route.params;
  const [titulo, setTitulo] = useState(atendimento.titulo);

  const handleSalvar = () => {
    setAtendimentos((prev) =>
      prev.map((a) => (a.id === atendimento.id ? { ...a, titulo } : a))
    );
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} value={titulo} onChangeText={setTitulo} />
      <Button title="Salvar Alterações" onPress={handleSalvar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});
