// App.js
import React, { useState } from "react";
import {
    View, Text, TextInput, TouchableOpacity, StyleSheet, Modal
} from "react-native";
export default function PaymentScreen({ navigation }) {
    const [selectedMethod, setSelectedMethod] = useState(null);
    const [showSuccess, setShowSuccess] = useState(false);
    const handleCompleteOrder = () => {
        setShowSuccess(true);
    };
    return (
        <View style={styles.container}>
            <Text style={styles.subHeader}>Choose your payment method</Text>
            {/* Payment options */}
            <View style={styles.optionsRow}>
                <TouchableOpacity onPress={() => setSelectedMethod("rupay")} style={[styles.option, selectedMethod === "rupay" && styles.active]}>
                    <Text>RuPay</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setSelectedMethod("visa")} style={[styles.option, selectedMethod === "visa" && styles.active]}>
                    <Text>Visa</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setSelectedMethod("phonepe")} style={[styles.option, selectedMethod === "phonepe" && styles.active]}>
                    <Text>PhonePe</Text>
                </TouchableOpacity>
            </View>

            {/* Card form */}
            {selectedMethod === "rupay" || selectedMethod === "visa" ? (
                <View>
                    <TextInput placeholder="Card Number" style={styles.input} />
                    <TextInput placeholder="Name on Card" style={styles.input} />
                    <View style={styles.row}>
                        <TextInput placeholder="Expiry Code" style={[styles.input, styles.half]} />
                        <TextInput placeholder="Security Code" style={[styles.input, styles.half]} />
                    </View>
                </View>
            ) : null}

            <Text style={styles.or}>OR</Text>

            {/* Pay on delivery */}
            <TouchableOpacity onPress={() => setSelectedMethod("cod")} style={[styles.option, selectedMethod === "cod" && styles.active]}>
                <Text>Pay on Delivery</Text>
            </TouchableOpacity>

            {/* Complete Order */}
            <TouchableOpacity style={styles.button} onPress={handleCompleteOrder}>
                <Text style={styles.buttonText}>Complete Order</Text>
            </TouchableOpacity>

            {/* Success Modal */}
            <Modal visible={showSuccess} transparent animationType="slide">
                <View style={styles.modalBackground}>
                    <View style={styles.modalBox}>
                        <Text style={styles.successIcon}>✅</Text>
                        <Text style={styles.successText}>Thank you</Text>
                        <Text>Your order has been placed successfully.</Text>
                        <Text>Estimated delivery time: 2:40 PM</Text>

                        <View style={styles.row}>
                            <TouchableOpacity style={styles.backBtn} onPress={() => {
                                setShowSuccess(false)
                                navigation.reset({
                                    index: 0,
                                    routes: [{ name: "HomeTabs" }],
                                });
                            }

                            }>
                                <Text>Back to Home</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.trackBtn} onPress={() => setShowSuccess(false)}>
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
    header: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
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

    // Modal
    modalBackground: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)" },
    modalBox: { backgroundColor: "#fff", padding: 20, borderRadius: 10, width: "80%", alignItems: "center" },
    successIcon: { fontSize: 40, marginBottom: 10 },
    successText: { fontSize: 20, fontWeight: "bold", color: "green", marginBottom: 10 },
    backBtn: { borderWidth: 1, borderColor: "orange", padding: 10, borderRadius: 5, margin: 5 },
    trackBtn: { backgroundColor: "orange", padding: 10, borderRadius: 5, margin: 5 }
});
