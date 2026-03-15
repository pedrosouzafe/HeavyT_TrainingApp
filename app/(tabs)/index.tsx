import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Home() {
    return (
        <ScrollView style={styles.container}>

            <Text style={styles.logo}>Heavy<Text style={styles.logoSpan}>T </Text>• Training</Text>
            <Text style={styles.subtitle}>Seu treino de hoje</Text>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Treino A</Text>
                <Text style={styles.cardText}>Peito • Tríceps • Ombro</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Treino B</Text>
                <Text style={styles.cardText}>Costas • Bíceps</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Treino C</Text>
                <Text style={styles.cardText}>Pernas</Text>
            </View>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0f0f0f",
        padding: 20
    },

    logo: {
        fontSize: 37,
        fontWeight: "bold",
        color: "#fff",
        marginTop: 40
    },

    logoSpan: {
        color: "#ff3b3b"
    },

    subtitle: {
        fontSize: 18,
        color: "#aaa",
        marginBottom: 20
    },

    card: {
        backgroundColor: "#1c1c1c",
        padding: 20,
        borderRadius: 12,
        marginBottom: 15
    },

    cardTitle: {
        color: "#fff",
        fontSize: 20,
        fontWeight: "bold"
    },

    cardText: {
        color: "#aaa",
        marginTop: 5
    }
});