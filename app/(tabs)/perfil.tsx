import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { User } from "@supabase/supabase-js";
import { supabase } from "../../services/supabase";

export default function Perfil() {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        supabase.auth.getUser().then(({ data: { user } }) => setUser(user));
    }, []);

    async function handleLogout() {
        Alert.alert("Sair", "Deseja sair da sua conta?", [
            { text: "Cancelar", style: "cancel" },
            {
                text: "Sair",
                style: "destructive",
                onPress: async () => {
                    await supabase.auth.signOut();
                },
            },
        ]);
    }

    const initials = user?.email?.slice(0, 2).toUpperCase() ?? "??";

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Perfil</Text>

            <View style={styles.avatarContainer}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{initials}</Text>
                </View>
                <Text style={styles.email}>{user?.email ?? "—"}</Text>
                <Text style={styles.since}>
                    Membro desde {user?.created_at ? new Date(user.created_at).toLocaleDateString("pt-BR") : "—"}
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Estatísticas</Text>
                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>3</Text>
                        <Text style={styles.statLabel}>Treinos</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>12</Text>
                        <Text style={styles.statLabel}>Exercícios</Text>
                    </View>
                </View>
            </View>

            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                <Ionicons name="log-out-outline" size={20} color="#ff3b3b" />
                <Text style={styles.logoutText}>Sair da conta</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0f0f0f",
        padding: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#fff",
        marginTop: 50,
        marginBottom: 30,
    },
    avatarContainer: {
        alignItems: "center",
        marginBottom: 36,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "#ff3b3b",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 12,
    },
    avatarText: {
        color: "#fff",
        fontSize: 28,
        fontWeight: "bold",
    },
    email: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    since: {
        color: "#666",
        fontSize: 13,
        marginTop: 4,
    },
    section: {
        marginBottom: 30,
    },
    sectionTitle: {
        color: "#aaa",
        fontSize: 13,
        fontWeight: "600",
        letterSpacing: 1,
        marginBottom: 12,
        textTransform: "uppercase",
    },
    statsRow: {
        flexDirection: "row",
        gap: 12,
    },
    statCard: {
        flex: 1,
        backgroundColor: "#1c1c1c",
        borderRadius: 12,
        padding: 20,
        alignItems: "center",
    },
    statValue: {
        color: "#ff3b3b",
        fontSize: 28,
        fontWeight: "bold",
    },
    statLabel: {
        color: "#aaa",
        fontSize: 13,
        marginTop: 4,
    },
    logoutButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        backgroundColor: "#1c1c1c",
        borderRadius: 12,
        padding: 18,
        borderWidth: 1,
        borderColor: "#2a2a2a",
    },
    logoutText: {
        color: "#ff3b3b",
        fontSize: 16,
        fontWeight: "600",
    },
});
