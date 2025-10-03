import { router } from "expo-router";
import { addDoc, collection, deleteDoc, doc, getDocs, onSnapshot, query, updateDoc, where } from "firebase/firestore";
import { createContext, useEffect, useState } from "react";
import { db } from "../firebaseConfig";

export const GearContext = createContext();

export default function GearProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  // ----------------- User Functions -----------------
  async function createAccount(username, password) {
    try {
      const q = query(collection(db, "users"), where("username", "==", username));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) throw new Error("Username already taken.");

      await addDoc(collection(db, "users"), { username, password });
      setCurrentUser({ username });
      return { success: true };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  async function signIn(username, password) {
    try {
      const q = query(
        collection(db, "users"),
        where("username", "==", username),
        where("password", "==", password)
      );
      const snapshot = await getDocs(q);
      if (snapshot.empty) throw new Error("Invalid username or password.");

      setCurrentUser({ username });
      return { success: true };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  function signOut() {
    setCurrentUser(null);
    router.push('/')
    setCartItems([]);
  }

  async function updateUsername(newUsername) {
    if (!currentUser) return { success: false, message: "No user logged in." };
    try {
      const q = query(collection(db, "users"), where("username", "==", newUsername));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) throw new Error("Username already taken.");

      const userQuery = query(collection(db, "users"), where("username", "==", currentUser.username));
      const userSnapshot = await getDocs(userQuery);
      if (!userSnapshot.empty) {
        const userDoc = userSnapshot.docs[0];
        await updateDoc(doc(db, "users", userDoc.id), { username: newUsername });
      }

      setCurrentUser({ username: newUsername });
      return { success: true };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  // ----------------- Cart Functions -----------------
  async function fetchCart() {
    if (!currentUser) return;
    try {
      const q = query(collection(db, "cart"), where("username", "==", currentUser.username));
      const snapshot = await getDocs(q);
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setCartItems(items);
    } catch (error) {
      console.log("Error fetching cart:", error.message);
    }
  }

  async function addToCart(item) {
    if (!currentUser) return { success: false, message: "No user logged in." };
    try {
      await addDoc(collection(db, "cart"), { username: currentUser.username, item: { ...item, quantity: 1 } });
      fetchCart();
      return { success: true };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  async function incrementQuantity(itemId) {
    try {
      const item = cartItems.find(i => i.id === itemId);
      const docRef = doc(db, "cart", itemId);
      await updateDoc(docRef, { item: { ...item.item, quantity: (item.item.quantity || 1) + 1 } });
      fetchCart();
    } catch (error) {
      console.log(error.message);
    }
  }

  async function decrementQuantity(itemId) {
    try {
      const item = cartItems.find(i => i.id === itemId);
      if ((item.item.quantity || 1) <= 1) return;
      const docRef = doc(db, "cart", itemId);
      await updateDoc(docRef, { item: { ...item.item, quantity: item.item.quantity - 1 } });
      fetchCart();
    } catch (error) {
      console.log(error.message);
    }
  }

  async function removeItem(itemId) {
    try {
      await deleteDoc(doc(db, "cart", itemId));
      fetchCart();
    } catch (error) {
      console.log(error.message);
    }
  }

  // ----------------- Orders -----------------
  async function placeOrder(item) {
    if (!currentUser) return { success: false, message: "No user logged in." };
    try {
      await addDoc(collection(db, "orders"), {
        username: currentUser.username,
        item,
        status: "Pending",
        createdAt: new Date()
      });
      return { success: true };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  // Auto-fetch cart whenever user changes
  useEffect(() => {
    fetchCart();
  }, [currentUser]);

 
async function fetchOrders() {
  if (!currentUser) return [];
  try {
    const q = query(collection(db, "orders"), where("username", "==", currentUser.username));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.log("Error fetching orders:", error.message);
    return [];
  }
}

 // Real-time orders listener
  function subscribeOrders(callback) {
    if (!currentUser) return () => {};
    const q = query(collection(db, "orders"), where("username", "==", currentUser.username));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const orders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(orders);
    });
    return unsubscribe;
  }

  async function cancelOrder(orderId) {
    try {
      await deleteDoc(doc(db, "orders", orderId));
    } catch (error) {
      console.log("Error cancelling order:", error.message);
    }
  }

  useEffect(() => { fetchCart(); }, [currentUser]);

  return (
    <GearContext.Provider
      value={{
        currentUser,
        createAccount,
        signIn,
        signOut,
        updateUsername,
        cartItems,
        fetchCart,
        addToCart,
        incrementQuantity,
        decrementQuantity,
        removeItem,
        placeOrder,
        setCurrentUser,
        fetchOrders,   
        cancelOrder, 
        subscribeOrders,
      }}
    >
      {children}
    </GearContext.Provider>
  );
}
