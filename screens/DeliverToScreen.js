import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from "react-native";

const DeliverToScreen = ({ navigation }) => {
    const [name, setName] = useState("");
    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [phone, setPhone] = useState("");

    const useProfileDetails = () => {
        // Hardcoded profile details (could be fetched from context/api)
        setName("Pakanati devi");
        setAddress("No:9 Kadiyadda");
        setCity("Tadepalligudem");
        setPhone("7386852158");
    };
const handleProceed = async () => {
  try {
    const res = await fetch("http://192.168.1.12:5000/api/address/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, address, city, phone }),
    });

    const data = await res.json(); // parse JSON directly
    console.log("🔎 Response JSON:", data);

    if (res.ok) {
      console.log("✅ Address saved:", data);
      navigation.navigate("OrderSummary", { name, address, city, phone });
    } else {
      alert(data.message || "Failed to save address");
    }
  } catch (err) {
    console.log("Error saving address:", err);
    alert("Failed to save address");
  }
};
    return (
    <View style={styles.container}>

    <Text style={styles.title}>Deliver to</Text>

    <Text style={styles.label}>Name:</Text>
    <TextInput style={styles.input} value={name} onChangeText={setName} />

    <Text style={styles.label}>Address:</Text>
    <TextInput style={styles.input} value={address} onChangeText={setAddress} />

    <Text style={styles.label}>City:</Text>
    <TextInput style={styles.input} value={city} onChangeText={setCity} />

    <Text style={styles.label}>Phone:</Text>
    <TextInput
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
    />

    <Text style={styles.or}>OR</Text>

    <TouchableOpacity style={styles.profileBtn} onPress={useProfileDetails}>
        <Text>Use my profile details</Text>
    </TouchableOpacity>

    <TouchableOpacity style={styles.proceedBtn} onPress={handleProceed}>
        <Text style={styles.proceedText}>Proceed</Text>
    </TouchableOpacity>
    </View>

    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "#fff" },
    title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
    label: { marginTop: 10, fontWeight: "600" },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 10,
        marginTop: 5,
    },
    or: { textAlign: "center", marginVertical: 15, fontWeight: "bold" },
    profileBtn: {
        borderWidth: 1,
        borderColor: "orange",
        borderRadius: 8,
        padding: 12,
        alignItems: "center",
        marginBottom: 20,
    },
    proceedBtn: {
        backgroundColor: "orange",
        padding: 15,
        borderRadius: 8,
        alignItems: "center",
    },
    proceedText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});

export default DeliverToScreen;
