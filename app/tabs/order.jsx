import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Alert, FlatList, Image, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useGear } from "../../hooks/useGear";

export default function OrderScreen() {
  const { currentUser, subscribeOrders, cancelOrder } = useGear();
  const [orders, setOrders] = useState([]);

  // Subscribe to orders in real-time
  useEffect(() => {
    if (!currentUser) return;
    const unsubscribe = subscribeOrders(setOrders);
    return () => unsubscribe();
  }, [currentUser]);

  // Cross-platform cancel
  const handleCancelOrder = async (orderId) => {
    let confirmed = false;

    if (Platform.OS === "web") {
      confirmed = window.confirm("Are you sure you want to cancel this order?");
    } else {
      confirmed = await new Promise((resolve) => {
        Alert.alert(
          "Cancel Order",
          "Are you sure you want to cancel this order?",
          [
            { text: "No", onPress: () => resolve(false) },
            { text: "Yes", onPress: () => resolve(true) },
          ],
          { cancelable: true }
        );
      });
    }

    if (confirmed) {
      await cancelOrder(orderId);
    }
  };

  const renderItem = ({ item }) => {
    const qty = item.item.quantity || 1;
    const totalPrice = (item.item.price * qty).toFixed(2);

    return (
      <View style={styles.card}>
        <Image source={{ uri: item.item.image }} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.name}>{item.item.name}</Text>
          <Text style={styles.details}>Quantity: {qty} | Total: ${totalPrice}</Text>
          <Text style={styles.status}>Status: {item.status}</Text>
        </View>
        <TouchableOpacity onPress={() => handleCancelOrder(item.id)} style={styles.cancelButton}>
          <Ionicons name="close-circle-outline" size={28} color="#ff4d4d" />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No Orders</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 10 }}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#6d6767ff" },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { fontSize: 20, fontWeight: "bold", color: "#fff" },
  card: {
    flexDirection: "row",
    backgroundColor: "#2b2b2b",
    borderRadius: 15,
    marginBottom: 10,
    padding: 10,
    alignItems: "center",
  },
  image: { width: 80, height: 80, borderRadius: 10 },
  info: { flex: 1, marginLeft: 10 },
  name: { fontSize: 16, fontWeight: "bold", color: "#fff", marginBottom: 5 },
  details: { fontSize: 14, color: "#ffb74d", fontWeight: "600" },
  status: { fontSize: 14, color: "#fff", marginTop: 3 },
  cancelButton: { paddingLeft: 10 },
});
