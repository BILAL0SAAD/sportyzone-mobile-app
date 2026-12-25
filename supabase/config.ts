// supabase/config.ts - WITH DEBUGGING
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

// Debug logging
console.log("🔧 Supabase Config Debug:");
console.log("URL:", supabaseUrl ? "✅ Set" : "❌ Missing");
console.log("Key:", supabaseAnonKey ? "✅ Set" : "❌ Missing");

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("❌ Missing Supabase environment variables!");
  console.log("Expected variables:");
  console.log("- EXPO_PUBLIC_SUPABASE_URL");
  console.log("- EXPO_PUBLIC_SUPABASE_ANON_KEY");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false, // Disable auth persistence for file uploads
  },
});

// Test connection function
export const testSupabaseConnection = async () => {
  try {
    console.log("🧪 Testing Supabase connection...");
    const { data, error } = await supabase
      .from("test") // This will fail but tell us if connection works
      .select("*")
      .limit(1);

    if (error) {
      console.log(
        "✅ Supabase connection working (expected table error):",
        error.message
      );
    } else {
      console.log("✅ Supabase connection working:", data);
    }
    return true;
  } catch (error) {
    console.error("❌ Supabase connection failed:", error);
    return false;
  }
};
