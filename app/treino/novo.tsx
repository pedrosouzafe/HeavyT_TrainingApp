import { useCallback, useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { supabase } from "../../services/supabase";

type ExerciseForm = {
    uid: string;
    name: string;
    description: string;
    sets: string;
    reps: string;
    youtubeId: string;
};

function newExercise(): ExerciseForm {
    return { uid: Math.random().toString(36).slice(2), name: "", description: "", sets: "3", reps: "8–12", youtubeId: "" };
}

export default function NovoTreino() {
    const [name, setName] = useState("");
    const [tagInput, setTagInput] = useState("");
    const [tags, setTags] = useState<string[]>([]);
    const [exercises, setExercises] = useState<ExerciseForm[]>([newExercise()]);
    const [saving, setSaving] = useState(false);

    function addTag() {
        const trimmed = tagInput.trim();
        if (trimmed && !tags.includes(trimmed)) {
            setTags((prev) => [...prev, trimmed]);
        }
        setTagInput("");
    }

    function removeTag(tag: string) {
        setTags((prev) => prev.filter((t) => t !== tag));
    }

    function addExercise() {
        setExercises((prev) => [...prev, newExercise()]);
    }

    function removeExercise(uid: string) {
        setExercises((prev) => prev.filter((e) => e.uid !== uid));
    }

    function updateExercise(uid: string, field: keyof ExerciseForm, value: string) {
        setExercises((prev) =>
            prev.map((e) => (e.uid === uid ? { ...e, [field]: value } : e))
        );
    }

    async function handleSave() {
        if (!name.trim()) {
            Alert.alert("Informe o nome do treino");
            return;
        }
        if (exercises.some((e) => !e.name.trim())) {
            Alert.alert("Todos os exercícios precisam ter um nome");
            return;
        }

        setSaving(true);
        const { data: { user } } = await supabase.auth.getUser();

        const { error } = await supabase.from("custom_workouts").insert({
            user_id: user!.id,
            name: name.trim(),
            tags,
            exercises: exercises.map((e) => ({
                id: e.uid,
                name: e.name.trim(),
                description: e.description.trim(),
                sets: parseInt(e.sets) || 3,
                reps: e.reps.trim() || "8–12",
                youtubeId: e.youtubeId.trim(),
            })),
        });

        setSaving(false);

        if (error) {
            Alert.alert("Erro ao salvar", error.message);
        } else {
            router.back();
        }
    }

    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
            <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">

                <Text style={styles.label}>Nome do Treino</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: Treino de Força — Pernas"
                    placeholderTextColor="#555"
                    value={name}
                    onChangeText={setName}
                />

                <Text style={styles.label}>Tags</Text>
                <View style={styles.tagInputRow}>
                    <TextInput
                        style={[styles.input, { flex: 1, marginBottom: 0 }]}
                        placeholder="Ex: Pernas, Força, Glúteo..."
                        placeholderTextColor="#555"
                        value={tagInput}
                        onChangeText={setTagInput}
                        onSubmitEditing={addTag}
                        returnKeyType="done"
                    />
                    <TouchableOpacity style={styles.tagAddButton} onPress={addTag}>
                        <Text style={styles.tagAddText}>+</Text>
                    </TouchableOpacity>
                </View>

                {tags.length > 0 && (
                    <View style={styles.tagsRow}>
                        {tags.map((tag) => (
                            <Pressable key={tag} style={styles.tag} onPress={() => removeTag(tag)}>
                                <Text style={styles.tagText}>{tag}</Text>
                                <Ionicons name="close" size={13} color="#8B5CF6" />
                            </Pressable>
                        ))}
                    </View>
                )}

                <Text style={[styles.label, { marginTop: 24 }]}>Exercícios</Text>

                {exercises.map((ex, index) => (
                    <View key={ex.uid} style={styles.exerciseCard}>
                        <View style={styles.exerciseHeader}>
                            <Text style={styles.exerciseNumber}>Exercício {index + 1}</Text>
                            {exercises.length > 1 && (
                                <TouchableOpacity onPress={() => removeExercise(ex.uid)}>
                                    <Ionicons name="trash-outline" size={18} color="#ff3b3b" />
                                </TouchableOpacity>
                            )}
                        </View>

                        <TextInput
                            style={styles.input}
                            placeholder="Nome do exercício *"
                            placeholderTextColor="#555"
                            value={ex.name}
                            onChangeText={(v) => updateExercise(ex.uid, "name", v)}
                        />

                        <TextInput
                            style={[styles.input, styles.inputMultiline]}
                            placeholder="Descrição (opcional)"
                            placeholderTextColor="#555"
                            value={ex.description}
                            onChangeText={(v) => updateExercise(ex.uid, "description", v)}
                            multiline
                            numberOfLines={3}
                        />

                        <View style={styles.row}>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.sublabel}>Séries</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="3"
                                    placeholderTextColor="#555"
                                    value={ex.sets}
                                    onChangeText={(v) => updateExercise(ex.uid, "sets", v)}
                                    keyboardType="number-pad"
                                />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.sublabel}>Reps / Tempo</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="8–12"
                                    placeholderTextColor="#555"
                                    value={ex.reps}
                                    onChangeText={(v) => updateExercise(ex.uid, "reps", v)}
                                />
                            </View>
                        </View>

                        <TextInput
                            style={styles.input}
                            placeholder="ID do vídeo YouTube (opcional)"
                            placeholderTextColor="#555"
                            value={ex.youtubeId}
                            onChangeText={(v) => updateExercise(ex.uid, "youtubeId", v)}
                            autoCapitalize="none"
                        />
                        <Text style={styles.hint}>
                            Ex: o link youtube.com/watch?v=<Text style={{ color: "#8B5CF6" }}>dQw4w9WgXcQ</Text> — cole somente a parte destacada
                        </Text>
                    </View>
                ))}

                <TouchableOpacity style={styles.addExerciseButton} onPress={addExercise}>
                    <Ionicons name="add-circle-outline" size={20} color="#8B5CF6" />
                    <Text style={styles.addExerciseText}>Adicionar exercício</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.saveButton, saving && { opacity: 0.6 }]}
                    onPress={handleSave}
                    disabled={saving}
                >
                    <Text style={styles.saveText}>{saving ? "Salvando..." : "Salvar Treino"}</Text>
                </TouchableOpacity>

                <View style={{ height: 60 }} />
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0f0f0f",
        padding: 20,
    },
    label: {
        color: "#aaa",
        fontSize: 12,
        fontWeight: "700",
        letterSpacing: 1,
        textTransform: "uppercase",
        marginBottom: 8,
    },
    sublabel: {
        color: "#666",
        fontSize: 12,
        marginBottom: 6,
    },
    input: {
        backgroundColor: "#1c1c1c",
        color: "#fff",
        borderRadius: 10,
        padding: 14,
        fontSize: 15,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: "#2a2a2a",
    },
    inputMultiline: {
        minHeight: 72,
        textAlignVertical: "top",
    },
    tagInputRow: {
        flexDirection: "row",
        gap: 8,
        marginBottom: 10,
    },
    tagAddButton: {
        backgroundColor: "#8B5CF6",
        borderRadius: 10,
        paddingHorizontal: 18,
        justifyContent: "center",
    },
    tagAddText: {
        color: "#fff",
        fontSize: 22,
        fontWeight: "bold",
    },
    tagsRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
        marginBottom: 8,
    },
    tag: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        backgroundColor: "#1c1c1c",
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderWidth: 1,
        borderColor: "#8B5CF6",
    },
    tagText: {
        color: "#8B5CF6",
        fontSize: 13,
        fontWeight: "600",
    },
    exerciseCard: {
        backgroundColor: "#1c1c1c",
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#2a2a2a",
    },
    exerciseHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    exerciseNumber: {
        color: "#8B5CF6",
        fontWeight: "700",
        fontSize: 13,
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },
    row: {
        flexDirection: "row",
        gap: 10,
    },
    hint: {
        color: "#444",
        fontSize: 11,
        marginTop: -4,
        marginBottom: 4,
    },
    addExerciseButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        padding: 16,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#2a2a2a",
        borderStyle: "dashed",
        marginBottom: 24,
    },
    addExerciseText: {
        color: "#8B5CF6",
        fontSize: 15,
        fontWeight: "600",
    },
    saveButton: {
        backgroundColor: "#8B5CF6",
        borderRadius: 12,
        padding: 18,
        alignItems: "center",
    },
    saveText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
});
