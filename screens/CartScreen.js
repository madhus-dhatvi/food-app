// screens/CartScreen.js
import React, { useState } from "react";
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useApp } from "../context/AppContext";
import Cart from "../components/Cart";

export default function CartScreen({ navigation, route }) {

    const { cart } = useApp();
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    // const { item } = route.params;

    return (
        <>
            <View style={styles.container}>

                {cart.length === 0 ? (
                    <Text>Your cart is empty.</Text>
                ) : (
                    <>
                        <View style={{ flex: 3 }}>
                            <FlatList
                                data={cart}
                                keyExtractor={(item, index) => index.toString()}
                                renderItem={({ item }) => (
                                    // <Text>cart</Text>
                                    <Cart item={item} />

                                )}
                            />
                        </View>
                        {/* <Text style={styles.total}>Total: ₦{total}</Text> */}

                    </>
                )}
            </View>
            <View style={styles.priceContainer}>
                {/* Total Price Row */}
                <View style={styles.row}>
                    <Text style={styles.label}>Total Price</Text>
                    <Text style={styles.price}>₦{total}</Text>
                </View>

                {/* Checkout Button */}
                <TouchableOpacity style={styles.checkoutBtn} onPress={() => {
                    navigation.navigate("DeliverTo");
                }}>
                    <Text style={styles.checkoutText}>Check out</Text>
                </TouchableOpacity>

                {/* Add to Cart Button */}
                <TouchableOpacity style={styles.cartBtn}>
                    <Text style={styles.cartText}>Add to Cart</Text>
                </TouchableOpacity>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: { flex: 3, padding: 20 },
    title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
    item: { flexDirection: "row", justifyContent: "space-between", marginVertical: 5 },
    total: { marginTop: 20, fontWeight: "bold", fontSize: 18 },
    priceContainer: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        padding: 15,
        backgroundColor: "#fff",
        width: "90%",
        alignSelf: "center",

    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 20,
    },
    label: {
        fontSize: 18,
        fontWeight: "bold",
    },
    price: {
        fontSize: 18,
        fontWeight: "bold",
    },
    checkoutBtn: {
        backgroundColor: "orange",
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: "center",
        marginBottom: 10,
    },
    checkoutText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
    cartBtn: {
        borderWidth: 1,
        borderColor: "orange",
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: "center",
    },
    cartText: {
        color: "orange",
        fontSize: 16,
        fontWeight: "bold",
    },


});
