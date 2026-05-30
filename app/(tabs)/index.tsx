import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { workouts, categoryColors } from "../../data/workouts";

const WEEKDAY_WORKOUT: Record<number, string> = {
    0: "treino-c", // domingo
    1: "treino-a", // segunda
    2: "treino-b", // terça
    3: "treino-c", // quarta
    4: "treino-a", // quinta
    5: "treino-b", // sexta
    6: "treino-c", // sábado
};

export default function Home() {
    const today = new Date();
    const weekday = today.getDay();
    const todayWorkoutId = WEEKDAY_WORKOUT[weekday];
    const todayWorkout = workouts.find((w) => w.id === todayWorkoutId)!;
    const accentColor = categoryColors[todayWorkout.category];

    const dayNames = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.logo}>
                Heavy<Text style={styles.logoSpan}>T </Text>• Training
            </Text>
            <Text style={styles.date}>
                {dayNames[weekday]}, {today.toLocaleDateString("pt-BR", { day: "2-digit", month: "long" })}
            </Text>

            <Text style={styles.sectionTitle}>TREINO DE HOJE</Text>
            <TouchableOpacity
                style={[styles.featuredCard, { borderColor: accentColor }]}
                activeOpacity={0.8}
                onPress={() => router.push(`/treino/${todayWorkout.id}`)}
            >
                <View style={[styles.featuredAccent, { backgroundColor: accentColor }]} />
                <View style={styles.featuredContent}>
                    <Text style={styles.featuredTitle}>{todayWorkout.name}</Text>
                    <Text style={[styles.featuredCategory, { color: accentColor }]}>
                        {todayWorkout.categoryLabel}
                    </Text>
                    <View style={styles.featuredMeta}>
                        <Ionicons name="barbell-outline" size={14} color="#666" />
                        <Text style={styles.featuredMetaText}>
                            {todayWorkout.exercises.length} exercícios
                        </Text>
                    </View>
                </View>
                <Ionicons name="chevron-forward" size={22} color={accentColor} style={{ marginRight: 16 }} />
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>TODOS OS TREINOS</Text>
            {workouts
                .filter((w) => w.id !== todayWorkoutId)
                .map((workout) => {
                    const color = categoryColors[workout.category];
                    return (
                        <TouchableOpacity
                            key={workout.id}
                            style={styles.card}
                            activeOpacity={0.75}
                            onPress={() => router.push(`/treino/${workout.id}`)}
                        >
                            <View style={[styles.dot, { backgroundColor: color }]} />
                            <View style={{ flex: 1 }}>
                                <Text style={styles.cardTitle}>{workout.name}</Text>
                                <Text style={styles.cardSub}>{workout.categoryLabel}</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={18} color="#444" />
                        </TouchableOpacity>
                    );
                })}

            <View style={{ height: 30 }} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0f0f0f",
        padding: 20,
    },
    logo: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#fff",
        marginTop: 50,
    },
    logoSpan: {
        color: "#ff3b3b",
    },
    date: {
        color: "#666",
        fontSize: 14,
        marginTop: 4,
        marginBottom: 28,
    },
    sectionTitle: {
        color: "#444",
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 1.5,
        marginBottom: 12,
    },
    featuredCard: {
        backgroundColor: "#1c1c1c",
        borderRadius: 14,
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 28,
        borderWidth: 1,
        overflow: "hidden",
    },
    featuredAccent: {
        width: 5,
        alignSelf: "stretch",
    },
    featuredContent: {
        flex: 1,
        padding: 20,
    },
    featuredTitle: {
        color: "#fff",
        fontSize: 22,
        fontWeight: "bold",
    },
    featuredCategory: {
        fontSize: 13,
        fontWeight: "600",
        marginTop: 4,
    },
    featuredMeta: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        marginTop: 10,
    },
    featuredMetaText: {
        color: "#666",
        fontSize: 13,
    },
    card: {
        backgroundColor: "#1c1c1c",
        borderRadius: 12,
        padding: 16,
        marginBottom: 10,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    cardTitle: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "600",
    },
    cardSub: {
        color: "#666",
        fontSize: 12,
        marginTop: 2,
    },
});
