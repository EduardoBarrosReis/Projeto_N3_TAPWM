import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Button,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function ListaAtendimentos({ navigation }) {
  const [atendimentos, setAtendimentos] = useState([
    { id: "1", titulo: "Troca de senha", favorito: false },
    { id: "2", titulo: "Erro no sistema", favorito: true },
  ]);

  const toggleFavorito = (id) => {
    setAtendimentos((prev) =>
      prev.map((a) => (a.id === id ? { ...a, favorito: !a.favorito } : a))
    );
  };

  const excluirAtendimento = (id) => {
    setAtendimentos((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <View style={styles.container}>
      <Button
        title="Novo Atendimento"
        onPress={() => navigation.navigate("NovoAtendimento", { setAtendimentos })}
      />
      <FlatList
        data={atendimentos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() =>
              navigation.navigate("AtendimentoDetalhe", {
                atendimento: item,
                setAtendimentos,
              })
            }
          >
            <Text style={styles.nome}>
              {item.titulo} {item.favorito ? "⭐" : ""}
            </Text>
            <View style={styles.actions}>
              <Button
                title={item.favorito ? "Desfavoritar" : "Favoritar"}
                onPress={() => toggleFavorito(item.id)}
              />
              <Button
                title="Excluir"
                color="red"
                onPress={() => excluirAtendimento(item.id)}
              />
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    justifyContent: "space-between",
  },
  nome: { fontSize: 18, marginBottom: 5 },
  actions: { flexDirection: "row", gap: 10 },
});
