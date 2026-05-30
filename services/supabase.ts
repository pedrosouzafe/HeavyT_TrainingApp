import { createClient } from "@supabase/supabase-js";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SUPABASE_URL = "https://ampvcasylmkwfmjlmurq.supabase.co";
const SUPABASE_ANON_KEY =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFtcHZjYXN5bG1rd2ZtamxtdXJxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2MDUxNjgsImV4cCI6MjA5MDE4MTE2OH0.5CqOVk81ArDJgh0hMU36qZpRopLPVLCrTd-V7JSzEUI";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
});
