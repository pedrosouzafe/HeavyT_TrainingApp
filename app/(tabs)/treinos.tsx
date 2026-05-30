import { useCallback, useState } from "react";
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { workouts, categoryColors } from "../../data/workouts";
import { supabase } from "../../services/supabase";

type CustomWorkout = {
    id: string;
    name: string;
    tags: string[];
    exercises: { id: string }[];
};

type ListItem = {
    id: string;
    name: string;
    categoryLabel: string;
    category: string;
    exerciseCount: number;
    tags?: string[];
    isCustom: boolean;
};

export default function Treinos() {
    const [search, setSearch] = useState("");
    const [customWorkouts, setCustomWorkouts] = useState<ListItem[]>([]);
    const [loadingCustom, setLoadingCustom] = useState(true);

    useFocusEffect(
        useCallback(() => {
            fetchCustomWorkouts();
        }, [])
    );

    async function fetchCustomWorkouts() {
        setLoadingCustom(true);
        const { data } = await supabase
            .from("custom_workouts")
            .select("id, name, tags, exercises")
            .order("created_at", { ascending: false });

        if (data) {
            setCustomWorkouts(
                data.map((w: CustomWorkout) => ({
                    id: w.id,
                    name: w.name,
                    categoryLabel: w.tags?.join(" • ") || "Personalizado",
                    category: "custom",
                    exerciseCount: Array.isArray(w.exercises) ? w.exercises.length : 0,
                    tags: w.tags,
                    isCustom: true,
                }))
            );
        }
        setLoadingCustom(false);
    }

    const builtinItems: ListItem[] = workouts.map((w) => ({
        id: w.id,
        name: w.name,
        categoryLabel: w.categoryLabel,
        category: w.category,
        exerciseCount: w.exercises.length,
        isCustom: false,
    }));

    const allItems = [...builtinItems, ...customWorkouts];

    const query = search.trim().toLowerCase();
    const filtered = query
        ? allItems.filter(
              (w) =>
                  w.name.toLowerCase().includes(query) ||
                  w.categoryLabel.toLowerCase().includes(query) ||
                  w.tags?.some((t) => t.toLowerCase().includes(query))
          )
        : allItems;

    return (
        <View style={styles.wrapper}>
            <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={styles.title}>
                    Heavy<Text style={styles.titleSpan}>T </Text>• Treinos
                </Text>

                <View style={styles.searchContainer}>
                    <Ionicons name="search" size={16} color="#555" style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Buscar por nome ou tag..."
                        placeholderTextColor="#555"
                        value={search}
                        onChangeText={setSearch}
                        returnKeyType="search"
                    />
                    {search.length > 0 && (
                        <TouchableOpacity onPress={() => setSearch("")}>
                            <Ionicons name="close-circle" size={16} color="#555" />
                        </TouchableOpacity>
                    )}
                </View>

                {filtered.length === 0 && (
                    <Text style={styles.emptyText}>Nenhum treino encontrado</Text>
                )}

                {filtered.map((item) => {
                    const color = categoryColors[item.category] ?? categoryColors.custom;
                    return (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.card}
                            activeOpacity={0.75}
                            onPress={() => router.push(`/treino/${item.id}`)}
                        >
                            <View style={[styles.accent, { backgroundColor: color }]} />
                            <View style={styles.cardContent}>
                                <View style={styles.cardTitleRow}>
                                    <Text style={styles.cardTitle}>{item.name}</Text>
                                    {item.isCustom && (
                                        <View style={styles.customBadge}>
                                            <Text style={styles.customBadgeText}>meu treino</Text>
                                        </View>
                                    )}
                                </View>
                                <Text style={styles.cardSub}>{item.categoryLabel}</Text>
                                <Text style={styles.cardMeta}>
                                    {item.exerciseCount} exercício{item.exerciseCount !== 1 ? "s" : ""}
                                </Text>
                            </View>
                            <Text style={[styles.arrow, { color }]}>›</Text>
                        </TouchableOpacity>
                    );
                })}

                {loadingCustom && (
                    <ActivityIndicator color="#8B5CF6" style={{ marginTop: 12 }} />
                )}

                <View style={{ height: 100 }} />
            </ScrollView>

            <TouchableOpacity
                style={styles.fab}
                activeOpacity={0.85}
                onPress={() => router.push("/treino/novo")}
            >
                <Ionicons name="add" size={26} color="#fff" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: "#0f0f0f",
    },
    container: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#fff",
        marginTop: 50,
        marginBottom: 16,
    },
    titleSpan: {
        color: "#ff3b3b",
    },
    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#1c1c1c",
        borderRadius: 10,
        paddingHorizontal: 12,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: "#2a2a2a",
        gap: 8,
    },
    searchIcon: {
        marginRight: 2,
    },
    searchInput: {
        flex: 1,
        color: "#fff",
        fontSize: 15,
        paddingVertical: 12,
    },
    emptyText: {
        color: "#555",
        textAlign: "center",
        marginTop: 40,
        fontSize: 15,
    },
    card: {
        backgroundColor: "#1c1c1c",
        borderRadius: 14,
        marginBottom: 14,
        flexDirection: "row",
        alignItems: "center",
        overflow: "hidden",
    },
    accent: {
        width: 5,
        alignSelf: "stretch",
    },
    cardContent: {
        flex: 1,
        padding: 18,
    },
    cardTitleRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    cardTitle: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
    },
    customBadge: {
        backgroundColor: "#1a1030",
        borderRadius: 20,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderWidth: 1,
        borderColor: "#8B5CF6",
    },
    customBadgeText: {
        color: "#8B5CF6",
        fontSize: 10,
        fontWeight: "700",
    },
    cardSub: {
        color: "#aaa",
        fontSize: 13,
        marginTop: 3,
    },
    cardMeta: {
        color: "#555",
        fontSize: 12,
        marginTop: 6,
    },
    arrow: {
        fontSize: 28,
        paddingRight: 18,
        fontWeight: "bold",
    },
    fab: {
        position: "absolute",
        bottom: 110,
        right: 20,
        backgroundColor: "#8B5CF6",
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#8B5CF6",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 8,
    },
});
