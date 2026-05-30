import { addDoc, collection } from "firebase/firestore";
import { db } from "./firebase";

export async function adicionarContato(nome, email) {
    try {
        await addDoc(collection(db, "contatos"), {
            name: nome,
            email: email
        });

        console.log("Contato salvo com sucesso!");
    } catch (error) {
        console.log("Erro ao salvar:", error);
    }
}