// app/sign-up.js
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useGear } from "../hooks/useGear";

export default function SignUpScreen() {
  const { createAccount } = useGear();
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignUp() {
    const res = await createAccount(username.trim(), password.trim());

    if (res.success) {
      Alert.alert("Success", "Account created successfully!");
      router.push("/");
    } else {
      Alert.alert("Error", res.message);
    }
  }

  return (
    <View style={styles.container}>
      {/* App Icon */}
      <Ionicons name="shirt-outline" size={80} color="#333" style={styles.icon} />

      {/* App Name */}
      <Text style={styles.appName}>Ukays Vintage</Text>

      {/* Sign Up Title */}
      <Text style={styles.title}>Sign Up</Text>

      {/* Username Input */}
      <TextInput
        style={styles.input}
        placeholder="Create Username"
        value={username}
        onChangeText={setUsername}
      />

      {/* Password Input */}
      <TextInput
        style={styles.input}
        placeholder="Create Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* Sign Up Button */}
      <TouchableOpacity style={styles.button} onPress={handleSignUp}>
        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>

      {/* Navigate to Sign In */}
      <TouchableOpacity onPress={() => router.push("/")}>
        <Text style={styles.link}>Already have an account? Sign In</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    padding: 20, 
    backgroundColor: "#645f5fff" 
  },
  icon: {
    marginBottom: 10
  },
  appName: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20
  },
  title: { 
    fontSize: 24, 
    fontWeight: "600", 
    marginBottom: 20, 
    textAlign: "center" 
  },
  input: { 
    width: "100%",
    borderWidth: 1, 
    borderColor: "#ccc", 
    padding: 12, 
    marginBottom: 15, 
    borderRadius: 8,
    backgroundColor: "#fff"
  },
  button: { 
    backgroundColor: "#333", 
    padding: 15, 
    borderRadius: 8, 
    alignItems: "center", 
    width: "100%",
    marginBottom: 10
  },
  buttonText: { 
    color: "#fff", 
    fontSize: 16, 
    fontWeight: "600" 
  },
  link: { 
    marginTop: 10, 
    color: "#070a0eff", 
    textAlign: "center" 
  }
});
