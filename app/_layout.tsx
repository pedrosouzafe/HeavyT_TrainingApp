import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { router, Stack } from "expo-router";
import { Session } from "@supabase/supabase-js";
import { supabase } from "../services/supabase";

export default function RootLayout() {
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setLoading(false);
        });

        const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        });

        return () => listener.subscription.unsubscribe();
    }, []);

    useEffect(() => {
        if (loading) return;
        if (session) {
            router.replace("/(tabs)");
        } else {
            router.replace("/login");
        }
    }, [session, loading]);

    if (loading) {
        return (
            <View style={{ flex: 1, backgroundColor: "#0f0f0f", justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator color="#ff3b3b" size="large" />
            </View>
        );
    }

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="login" />
            <Stack.Screen
                name="treino/[id]"
                options={{
                    headerShown: true,
                    headerStyle: { backgroundColor: "#0f0f0f" },
                    headerTintColor: "#ff3b3b",
                    headerTitle: "",
                    headerBackTitle: "Voltar",
                }}
            />
            <Stack.Screen
                name="treino/novo"
                options={{
                    headerShown: true,
                    headerStyle: { backgroundColor: "#0f0f0f" },
                    headerTintColor: "#ff3b3b",
                    headerTitle: "Novo Treino",
                    headerTitleStyle: { color: "#fff" },
                    headerBackTitle: "Voltar",
                }}
            />
        </Stack>
    );
}
