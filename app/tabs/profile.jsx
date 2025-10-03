import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useGear } from "../../hooks/useGear";

export default function Profile() {
  const { currentUser, signOut, updateUsername } = useGear();
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [newUsername, setNewUsername] = useState(currentUser?.username || "");

  async function handleEditProfile() {
    const res = await updateUsername(newUsername.trim());
    if (res.success) {
      Alert.alert("Success", "Username updated!");
      setModalVisible(false);
    } else {
      Alert.alert("Error", res.message);
    }
  }

  function handleSignOut() {
    signOut();
    router.push("/");
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="shirt-outline" size={50} color="#fff" />
        <Text style={styles.appName}>Ukays Vintage</Text>
      </View>

      {/* User Info Card */}
      <View style={styles.card}>
        <Ionicons name="person-circle-outline" size={80} color="#989ea3ff" style={{ marginBottom: 10 }} />
        <Text style={styles.username}>{currentUser?.username || "Guest"}</Text>
        <Text style={styles.role}>bio</Text>
      </View>

      {/* Action Buttons */}
      <TouchableOpacity style={styles.button} onPress={() => setModalVisible(true)}>
        <Text style={styles.buttonText}>Edit Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.logoutButton]} onPress={handleSignOut}>
        <Text style={[styles.buttonText, { color: "#333" }]}>Sign Out</Text>
      </TouchableOpacity>

      {/* Edit Username Modal */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Edit Username</Text>
            <TextInput
              style={styles.input}
              value={newUsername}
              onChangeText={setNewUsername}
              placeholder="New username"
            />
            <TouchableOpacity style={styles.modalButton} onPress={handleEditProfile}>
              <Text style={styles.modalButtonText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={() => setModalVisible(false)}>
              <Text style={[styles.modalButtonText, { color: "#333" }]}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#6d6767ff", alignItems: "center", paddingTop: 50 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 30 },
  appName: { fontSize: 28, fontWeight: "bold", color: "#fff", marginLeft: 10 },
  card: {
    width: "90%",
    backgroundColor: "#2b2b2b",
    borderRadius: 15,
    paddingVertical: 30,
    alignItems: "center",
    marginBottom: 30,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5
  },
  username: { fontSize: 24, fontWeight: "bold", color: "#fff", marginBottom: 5 },
  role: { fontSize: 16, color: "#ccc" },
  button: { width: "90%", padding: 15, borderRadius: 10, backgroundColor: "#030507ff", alignItems: "center", marginBottom: 15 },
  logoutButton: { backgroundColor: "#ece8e1ff" },
  buttonText: { fontSize: 16, fontWeight: "600", color: "#fff" },
  modalContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.6)" },
  modalCard: { width: "80%", backgroundColor: "#2b2b2b", borderRadius: 15, padding: 20, alignItems: "center" },
  modalTitle: { fontSize: 20, fontWeight: "bold", color: "#fff", marginBottom: 15 },
  input: { width: "100%", backgroundColor: "#1a1a1a", color: "#fff", borderRadius: 8, padding: 12, marginBottom: 15, borderWidth: 1, borderColor: "#555" },
  modalButton: { width: "100%", padding: 12, borderRadius: 8, backgroundColor: "#1e90ff", alignItems: "center", marginBottom: 10 },
  modalButtonText: { color: "#fff", fontWeight: "600" },
  cancelButton: { backgroundColor: "#ffb74d" }
});
