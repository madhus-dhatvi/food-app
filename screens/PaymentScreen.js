import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal } from "react-native";
import { useApp } from "../context/AppContext";
import axios from "axios";

export default function PaymentScreen({ navigation, route }) {
  const { name, address, city, phone } = route.params;
  const { cart } = useApp();
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleCompleteOrder = async () => {
    if (!selectedMethod) return alert("Please select a payment method");

    try {
      const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
      const deliveryFee = 1100;
      const totalAmount = subtotal + deliveryFee;

      const orderData = {
        items: cart,
        customer: { name, address, city, phone },
        payment: { 
          method: selectedMethod, 
          status: selectedMethod === "cod" ? "pending" : "success"
        },
        subtotal,
        deliveryFee,
        totalAmount,
      };

      const res = await axios.post(
        "http://192.168.1.12:5000/api/orders/place",
        orderData
      );

      if (res.data.success) setShowSuccess(true);

    } catch (err) {
      console.error(err);
      alert("Failed to place order: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.subHeader}>Choose your payment method</Text>

      <View style={styles.optionsRow}>
        {["rupay", "visa", "phonepe"].map((method) => (
          <TouchableOpacity
            key={method}
            onPress={() => setSelectedMethod(method)}
            style={[styles.option, selectedMethod === method && styles.active]}
          >
            <Text>{method.charAt(0).toUpperCase() + method.slice(1)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {(selectedMethod === "rupay" || selectedMethod === "visa") && (
        <View>
          <TextInput placeholder="Card Number" style={styles.input} />
          <TextInput placeholder="Name on Card" style={styles.input} />
          <View style={styles.row}>
            <TextInput placeholder="Expiry Code" style={[styles.input, styles.half]} />
            <TextInput placeholder="Security Code" style={[styles.input, styles.half]} />
          </View>
        </View>
      )}

      <Text style={styles.or}>OR</Text>

      <TouchableOpacity
        onPress={() => setSelectedMethod("cod")}
        style={[styles.option, selectedMethod === "cod" && styles.active]}
      >
        <Text>Pay on Delivery</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleCompleteOrder}>
        <Text style={styles.buttonText}>Complete Order</Text>
      </TouchableOpacity>

      <Modal visible={showSuccess} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text style={styles.successIcon}>✅</Text>
            <Text style={styles.successText}>Thank you</Text>
            <Text>Your order has been placed successfully.</Text>

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.backBtn}
                onPress={() => {
                  setShowSuccess(false);
                  navigation.reset({ index: 0, routes: [{ name: "HomeTabs" }] });
                }}
              >
                <Text>Back to Home</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.trackBtn}
                onPress={() => setShowSuccess(false)}
              >
                <Text style={{ color: "#fff" }}>Track Order</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  subHeader: { fontSize: 16, marginBottom: 20 },
  optionsRow: { flexDirection: "row", justifyContent: "space-around", marginBottom: 20 },
  option: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 5 },
  active: { borderColor: "green", backgroundColor: "#eaffea" },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 5, marginVertical: 8 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  half: { flex: 1, marginHorizontal: 5 },
  or: { textAlign: "center", marginVertical: 15 },
  button: { backgroundColor: "orange", padding: 15, borderRadius: 5, alignItems: "center", marginTop: 10 },
  buttonText: { color: "#fff", fontWeight: "bold" },
  modalBackground: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)" },
  modalBox: { backgroundColor: "#fff", padding: 20, borderRadius: 10, width: "80%", alignItems: "center" },
  successIcon: { fontSize: 40, marginBottom: 10 },
  successText: { fontSize: 20, fontWeight: "bold", color: "green", marginBottom: 10 },
  backBtn: { borderWidth: 1, borderColor: "orange", padding: 10, borderRadius: 5, margin: 5 },
  trackBtn: { backgroundColor: "orange", padding: 10, borderRadius: 5, margin: 5 },
});
