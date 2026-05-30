import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { supabase } from "../services/supabase";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);

    async function handleAuth() {
        if (!email || !password) {
            Alert.alert("Preencha e-mail e senha");
            return;
        }
        setLoading(true);
        try {
            if (isLogin) {
                const { error } = await supabase.auth.signInWithPassword({ email, password });
                if (error) Alert.alert("Erro ao entrar", error.message);
            } else {
                const { error } = await supabase.auth.signUp({ email, password });
                if (error) Alert.alert("Erro ao cadastrar", error.message);
                else Alert.alert("Cadastro feito!", "Verifique seu e-mail para confirmar a conta.");
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <View style={styles.inner}>
                <Text style={styles.logo}>
                    Heavy<Text style={styles.logoSpan}>T</Text>
                </Text>
                <Text style={styles.subtitle}>Sua evolução começa aqui</Text>

                <TextInput
                    style={styles.input}
                    placeholder="E-mail"
                    placeholderTextColor="#666"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />
                <TextInput
                    style={styles.input}
                    placeholder="Senha"
                    placeholderTextColor="#666"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <TouchableOpacity style={styles.button} onPress={handleAuth} disabled={loading}>
                    {loading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.buttonText}>{isLogin ? "Entrar" : "Cadastrar"}</Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
                    <Text style={styles.toggle}>
                        {isLogin ? "Não tem conta? " : "Já tem conta? "}
                        <Text style={styles.toggleSpan}>{isLogin ? "Cadastre-se" : "Entrar"}</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0f0f0f",
    },
    inner: {
        flex: 1,
        justifyContent: "center",
        padding: 28,
    },
    logo: {
        fontSize: 48,
        fontWeight: "bold",
        color: "#fff",
        textAlign: "center",
        marginBottom: 6,
    },
    logoSpan: {
        color: "#ff3b3b",
    },
    subtitle: {
        color: "#666",
        fontSize: 16,
        textAlign: "center",
        marginBottom: 40,
    },
    input: {
        backgroundColor: "#1c1c1c",
        color: "#fff",
        borderRadius: 10,
        padding: 16,
        fontSize: 16,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: "#2a2a2a",
    },
    button: {
        backgroundColor: "#ff3b3b",
        borderRadius: 10,
        padding: 16,
        alignItems: "center",
        marginTop: 6,
        marginBottom: 20,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
    toggle: {
        color: "#666",
        textAlign: "center",
        fontSize: 14,
    },
    toggleSpan: {
        color: "#ff3b3b",
        fontWeight: "bold",
    },
});
