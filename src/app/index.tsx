import { addDoc, collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Button, FlatList, Text, TextInput, View } from "react-native";
import { db } from "../services/firebase";

export default function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contatos, setContatos] = useState<any[]>([]);

  const contatosRef = collection(db, "contatos");

  async function carregarContatos() {
    const data = await getDocs(contatosRef);

    setContatos(
      data.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
    );
  }

  useEffect(() => {
    carregarContatos();
  }, []);

  async function adicionarContato() {
    if (!name || !email) return;

    await addDoc(contatosRef, {
      name,
      email,
    });

    setName("");
    setEmail("");
    carregarContatos();
  }

  return (
    <View style={{ padding: 20, marginTop: 40 }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>
        App Contatos
      </Text>

      <TextInput
        placeholder="Nome"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
      />

      <Button title="Adicionar contato" onPress={adicionarContato} />

      <FlatList
        data={contatos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text>
            {item.name} - {item.email}
          </Text>
        )}
      />
    </View>
  );
}