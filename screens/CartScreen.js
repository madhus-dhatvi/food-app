import  { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useApp } from "../context/AppContext";
import Cart from "../components/Cart";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function CartScreen({ navigation }) {
  const { cart } = useApp();
  const [userId, setUserId] = useState(null);
  const total = cart.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);

  // ✅ Load userId when component mounts
  useEffect(() => {
    const fetchUserId = async () => {
      const id = await AsyncStorage.getItem("userId");
      if (!id) {
        Alert.alert("Not logged in", "Please login first.");
        navigation.navigate("Auth", { mode: "signin" });
      } else {
        setUserId(id);
      }
    };
    fetchUserId();
  }, []);

  // ✅ Save cart to DB
  async function saveCartToDB() {
      console.log("👉 Saving cart with userId:", userId); // 👈 add this
      console.log("👉 Items:", cart); // 👈 see what you're sending


    if (!userId) {
      Alert.alert("Error", "User not found. Please login.");
      return;
    }

    try {
      const itemsToSave = cart.map(item => ({
        name: item.name,
        price: item.price,
        quantity: item.qty || 1,
      }));

      const res = await fetch("http://192.168.1.12:5000/api/cart/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, items: itemsToSave }),
      });

      const data = await res.json();
      if (res.ok) {
        console.log("Cart saved:", data);
        Alert.alert("Success", "Cart saved successfully!");
      } else {
        Alert.alert("Error", data.message || "Failed to save cart");
      }
    } catch (err) {
      console.log("Error saving cart:", err);
      Alert.alert("Error", "Failed to save cart");
    }
  }

  return (
    <>
      <View style={styles.container}>
        {cart.length === 0 ? (
          <Text>Your cart is empty.</Text>
        ) : (
          <FlatList
            data={cart}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => <Cart item={item} />}
          />
        )}
      </View>

      <View style={styles.priceContainer}>
        <View style={styles.row}>
          <Text style={styles.label}>Total Price</Text>
          <Text style={styles.price}>₹{total}</Text>
        </View>

        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={async () => {
            await saveCartToDB();
            navigation.navigate("DeliverTo");
          }}
        >
          <Text style={styles.checkoutText}>Check out</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cartBtn} onPress={saveCartToDB}>
          <Text style={styles.cartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 3, padding: 20 },
  priceContainer: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 15,
    backgroundColor: "#fff",
    width: "90%",
    alignSelf: "center",
  },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  label: { fontSize: 18, fontWeight: "bold" },
  price: { fontSize: 18, fontWeight: "bold" },
  checkoutBtn: {
    backgroundColor: "orange",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  checkoutText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  cartBtn: {
    borderWidth: 1,
    borderColor: "orange",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  cartText: { color: "orange", fontSize: 16, fontWeight: "bold" },
});
