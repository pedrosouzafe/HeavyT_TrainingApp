import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Image,
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { workouts, categoryColors, Exercise } from "../../data/workouts";
import { supabase } from "../../services/supabase";

type WorkoutDisplay = {
    id: string;
    name: string;
    categoryLabel: string;
    category: string;
    exercises: Exercise[];
};

function YoutubeThumbnail({ videoId }: { videoId: string }) {
    return (
        <TouchableOpacity
            style={styles.thumbnailContainer}
            activeOpacity={0.85}
            onPress={() => Linking.openURL(`https://www.youtube.com/watch?v=${videoId}`)}
        >
            <Image
                source={{ uri: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` }}
                style={styles.thumbnail}
                resizeMode="cover"
            />
            <View style={styles.playOverlay}>
                <View style={styles.playButton}>
                    <Ionicons name="play" size={22} color="#fff" />
                </View>
            </View>
            <View style={styles.youtubeBadge}>
                <Ionicons name="logo-youtube" size={14} color="#FF0000" />
                <Text style={styles.youtubeBadgeText}>Abrir no YouTube</Text>
            </View>
        </TouchableOpacity>
    );
}

export default function TreinoDetail() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [workout, setWorkout] = useState<WorkoutDisplay | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const builtin = workouts.find((w) => w.id === id);
        if (builtin) {
            setWorkout(builtin);
            setLoading(false);
            return;
        }

        supabase
            .from("custom_workouts")
            .select("*")
            .eq("id", id)
            .single()
            .then(({ data, error }) => {
                if (!error && data) {
                    setWorkout({
                        id: data.id,
                        name: data.name,
                        categoryLabel: data.tags?.join(" • ") || "Personalizado",
                        category: "custom",
                        exercises: data.exercises as Exercise[],
                    });
                }
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
                <ActivityIndicator color="#ff3b3b" size="large" />
            </View>
        );
    }

    if (!workout) {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>Treino não encontrado.</Text>
            </View>
        );
    }

    const accentColor = categoryColors[workout.category] ?? categoryColors.custom;

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.workoutName}>{workout.name}</Text>
                <Text style={[styles.categoryLabel, { color: accentColor }]}>
                    {workout.categoryLabel}
                </Text>
            </View>

            {workout.exercises.map((exercise, index) => (
                <View key={exercise.id ?? index} style={styles.exerciseCard}>
                    <Text style={styles.exerciseName}>{exercise.name}</Text>

                    <View style={styles.setsRow}>
                        <View style={[styles.badge, { borderColor: accentColor }]}>
                            <Text style={[styles.badgeText, { color: accentColor }]}>
                                {exercise.sets} séries
                            </Text>
                        </View>
                        <View style={[styles.badge, { borderColor: accentColor }]}>
                            <Text style={[styles.badgeText, { color: accentColor }]}>
                                {exercise.reps} reps
                            </Text>
                        </View>
                    </View>

                    {!!exercise.description && (
                        <Text style={styles.description}>{exercise.description}</Text>
                    )}

                    {!!exercise.youtubeId && (
                        <YoutubeThumbnail videoId={exercise.youtubeId} />
                    )}
                </View>
            ))}

            <View style={{ height: 40 }} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0f0f0f",
    },
    header: {
        padding: 24,
        paddingTop: 16,
    },
    workoutName: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#fff",
    },
    categoryLabel: {
        fontSize: 14,
        marginTop: 4,
        fontWeight: "600",
    },
    exerciseCard: {
        backgroundColor: "#1c1c1c",
        borderRadius: 14,
        marginHorizontal: 16,
        marginBottom: 20,
        padding: 18,
    },
    exerciseName: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 10,
    },
    setsRow: {
        flexDirection: "row",
        gap: 8,
        marginBottom: 12,
    },
    badge: {
        borderWidth: 1,
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 4,
    },
    badgeText: {
        fontSize: 13,
        fontWeight: "600",
    },
    description: {
        color: "#aaa",
        fontSize: 14,
        lineHeight: 22,
        marginBottom: 16,
    },
    thumbnailContainer: {
        height: 180,
        borderRadius: 10,
        overflow: "hidden",
        backgroundColor: "#000",
    },
    thumbnail: {
        width: "100%",
        height: "100%",
    },
    playOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.35)",
    },
    playButton: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: "rgba(0,0,0,0.7)",
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 2,
        borderColor: "rgba(255,255,255,0.3)",
    },
    youtubeBadge: {
        position: "absolute",
        bottom: 10,
        right: 10,
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        backgroundColor: "rgba(0,0,0,0.75)",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
    },
    youtubeBadgeText: {
        color: "#fff",
        fontSize: 11,
        fontWeight: "600",
    },
    errorText: {
        color: "#aaa",
        textAlign: "center",
        marginTop: 40,
        fontSize: 16,
    },
});
