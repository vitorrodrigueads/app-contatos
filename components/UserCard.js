import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function UserCard({ name, email }) {
    return (
        <View style={styles.card}>
            <Text style={styles.nome}>{name}</Text>
            <Text>{email}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#eee",
        padding: 15,
        marginBottom: 10,
        borderRadius: 8,
    },
    nome: {
        fontWeight: "bold",
    },
});