import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { FlatList, Image, Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useGear } from "../../hooks/useGear";

export default function CartScreen() {
  const { cartItems, incrementQuantity, decrementQuantity, removeItem, placeOrder } = useGear();
  const [selectedItem, setSelectedItem] = useState(null); // item selected for order
  const [modalVisible, setModalVisible] = useState(false);

  if (!cartItems.length) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}> Cart is Empty</Text>
      </View>
    );
  }

  const handleItemPress = (item) => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  const confirmOrder = async () => {
    if (selectedItem) {
      await placeOrder(selectedItem.item); // place order
      removeItem(selectedItem.id); // remove from cart after ordering
      setModalVisible(false);
      setSelectedItem(null);
    }
  };

  const renderItem = ({ item }) => {
    const qty = item.item.quantity || 1;
    const totalPrice = (item.item.price * qty).toFixed(2);

    return (
      <TouchableOpacity onPress={() => handleItemPress(item)}>
        <View style={styles.card}>
          <Image source={{ uri: item.item.image }} style={styles.image} />
          <View style={styles.info}>
            <Text style={styles.name}>{item.item.name}</Text>
            <Text style={styles.price}>${totalPrice}</Text>
            <View style={styles.quantityContainer}>
              <TouchableOpacity onPress={() => decrementQuantity(item.id)} style={styles.qtyButton}>
                <Ionicons name="remove-circle-outline" size={24} color="#1e90ff" />
              </TouchableOpacity>
              <Text style={styles.qtyText}>{qty}</Text>
              <TouchableOpacity onPress={() => incrementQuantity(item.id)} style={styles.qtyButton}>
                <Ionicons name="add-circle-outline" size={24} color="#1e90ff" />
              </TouchableOpacity>
            </View>
          </View>
          <TouchableOpacity onPress={() => removeItem(item.id)} style={styles.deleteButton}>
            <Ionicons name="trash-outline" size={24} color="#ff4d4d" />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#1a1a1a" }}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 10 }}
        renderItem={renderItem}
      />

      {/* Modal for order confirmation */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>
              Place order for {selectedItem?.item.name}?
            </Text>
            <View style={styles.modalButtons}>
              <Pressable style={[styles.modalButton, styles.confirmButton]} onPress={confirmOrder}>
                <Text style={styles.modalButtonText}>Place Order</Text>
              </Pressable>
              <Pressable style={[styles.modalButton, styles.cancelButton]} onPress={() => setModalVisible(false)}>
                <Text style={styles.modalButtonText}>Cancel</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#6d6767ff" },
  emptyText: { fontSize: 20, fontWeight: "bold", color: "#fff" },
  card: { flexDirection: "row", backgroundColor: "#2b2b2b", borderRadius: 15, marginBottom: 10, padding: 10, alignItems: "center" },
  image: { width: 80, height: 80, borderRadius: 10 },
  info: { flex: 1, marginLeft: 10 },
  name: { fontSize: 16, fontWeight: "bold", color: "#fff", marginBottom: 5 },
  price: { fontSize: 14, color: "#ffb74d", fontWeight: "600" },
  quantityContainer: { flexDirection: "row", alignItems: "center", marginTop: 5 },
  qtyButton: { marginHorizontal: 5 },
  qtyText: { fontSize: 16, color: "#fff", fontWeight: "600" },
  deleteButton: { paddingLeft: 10 },

  modalContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.6)" },
  modalContent: { width: 300, backgroundColor: "#2b2b2b", borderRadius: 10, padding: 20, alignItems: "center" },
  modalText: { color: "#fff", fontSize: 18, marginBottom: 20, textAlign: "center" },
  modalButtons: { flexDirection: "row", justifyContent: "space-between", width: "100%" },
  modalButton: { flex: 1, marginHorizontal: 5, paddingVertical: 10, borderRadius: 8, alignItems: "center" },
  confirmButton: { backgroundColor: "#1e90ff" },
  cancelButton: { backgroundColor: "#ff4d4d" },
  modalButtonText: { color: "#fff", fontWeight: "bold" }
});
