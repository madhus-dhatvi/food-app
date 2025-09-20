import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image, FlatList } from "react-native";
import { useApp } from "../context/AppContext";
import OrderSummaryCart from "../components/OrderSummaryCart";

const OrderSummaryScreen = ({ navigation, route }) => {
    const { name, address, city, phone } = route.params;
    const { cart } = useApp();
    return (
        <View style={styles.container}>
            {/* Order details */}
            <View style={styles.card}>
                <Text style={styles.subtitle}>Order details</Text>
              {cart.map((item, index) => (
               <OrderSummaryCart key={item._id || index} item={item} />
               ))}
                {/* <FlatList data={cart} keyExtractor={() => new Date().toString() + Math.random().toString()} renderItem={(cartData) => { <OrderSummaryCart item={cartData.item} /> }} /> */}
                <Text>Sub total: ₦1,300</Text>
                <Text>Delivery fee: ₦1,100</Text>
                <Text style={{ fontWeight: "bold" }}>Amount payable: ₦1,400</Text>
            </View>
            {/* Delivery Address */}
            <View style={styles.card}>
                <Text style={styles.subtitle}>Delivery address</Text>
                <Text>Name: {name}</Text>
                <Text>Address: {address}</Text>
                <Text>City: {city}</Text>
                <Text>Phone: {phone}</Text>
            </View>

            {/* Proceed Button */}
            <TouchableOpacity style={styles.payBtn} onPress={() => {
                navigation.navigate("PaymentScreen",
                    {
                        name,
                       address,
                        city,
                        phone,
                    }
                    
                );
            }}>
                <Text style={styles.payText}>Proceed to payment</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "#fff" },
    title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
    subtitle: { fontWeight: "bold", marginBottom: 10 },
    card: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 15,
        marginBottom: 20,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10,
        alignItems: "center",
    },
    img: { width: 40, height: 40, marginRight: 10 },
    price: { fontWeight: "bold" },
    payBtn: {
        backgroundColor: "orange",
        padding: 15,
        borderRadius: 8,
        alignItems: "center",
    },
    payText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});

export default OrderSummaryScreen;
