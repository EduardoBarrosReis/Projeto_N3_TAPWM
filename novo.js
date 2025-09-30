import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

export default function NovoAtendimento({ route, navigation }) {
  const { setAtendimentos } = route.params;
  const [titulo, setTitulo] = useState("");

  const handleSalvar = () => {
    if (titulo.trim()) {
      setAtendimentos((prev) => [
        ...prev,
        { id: Date.now().toString(), titulo, favorito: false },
      ]);
      navigation.goBack();
    } else {
      alert("Digite um título válido!");
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Título do atendimento"
        value={titulo}
        onChangeText={setTitulo}
      />
      <Button title="Salvar" onPress={handleSalvar} />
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
