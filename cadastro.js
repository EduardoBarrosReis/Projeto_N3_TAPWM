import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function Cadastro({ setUser }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [usuarios, setUsuarios] = useState([]); // lista de usuários cadastrados
  const [modo, setModo] = useState("login"); // "login" ou "cadastro"

  const handleLogin = () => {
    const user = usuarios.find(
      (u) => u.email === email && u.senha === senha
    );
    if (user) {
      setUser(user); // loga o usuário
    } else {
      alert("Usuário ou senha incorretos!");
    }
  };

  const handleCadastro = () => {
    if (usuarios.some((u) => u.email === email)) {
      alert("Este e-mail já está cadastrado!");
      return;
    }
    if (email && senha) {
      const novo = { email, senha };
      setUsuarios((prev) => [...prev, novo]);
      setUser(novo); // já entra logado
    } else {
      alert("Preencha todos os campos!");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {modo === "login" ? "Entrar no Sistema" : "Cadastrar Novo Usuário"}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      {modo === "login" ? (
        <Button title="Entrar" onPress={handleLogin} />
      ) : (
        <Button title="Cadastrar" onPress={handleCadastro} />
      )}

      <View style={{ marginTop: 20 }}>
        <Button
          title={
            modo === "login"
              ? "Ainda não tem conta? Cadastrar"
              : "Já tem conta? Fazer Login"
          }
          onPress={() => setModo(modo === "login" ? "cadastro" : "login")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 22, marginBottom: 20, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});
