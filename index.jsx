import React, { useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Cadastro from "./cadastro";
import ListaAtendimentos from "./contatos";
import NovoAtendimento from "./contatos/novo";
import AtendimentoDetalhe from "./contatos/[id]";

const Stack = createNativeStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <Stack.Navigator>
      {!user ? (
        <Stack.Screen name="Cadastro">
          {(props) => <Cadastro {...props} setUser={setUser} />}
        </Stack.Screen>
      ) : (
        <>
          <Stack.Screen
            name="Atendimentos"
            options={{ title: "Meus Atendimentos" }}
          >
            {(props) => <ListaAtendimentos {...props} user={user} />}
          </Stack.Screen>
          <Stack.Screen
            name="NovoAtendimento"
            component={NovoAtendimento}
            options={{ title: "Novo Atendimento" }}
          />
          <Stack.Screen
            name="AtendimentoDetalhe"
            component={AtendimentoDetalhe}
            options={{ title: "Detalhes do Atendimento" }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}
