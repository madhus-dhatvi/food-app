import React from 'react';
import { ImageBackground } from 'react-native';
import { View, Text, Button, StyleSheet, TouchableOpacity } from 'react-native';

export default function StartScreenOne({ navigation }) {
  function capitalize(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
  return (
    <View style={styles.container}>
      {/* Replace with your background image etc */}
      <ImageBackground style={{ flex: 1, width: "100%", height: "100%" }}
        source={{
          uri: 'https://images.unsplash.com/photo-1615719413546-198b25453f85?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Zm9vZCUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D',
        }}
        resizeMode="cover"
      >

        <View style={{ flex: 1, justifyContent: "center", marginTop: 200, alignItems: "center" }}>

          <Text style={styles.title}>Yummies</Text>
          <Text style={styles.subtitle}>{capitalize("tasty meals delivered to your doorstep")}</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('AuthScreen')}
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'white' },
  title: { fontSize: 32, fontWeight: 'bold', marginTop: 20, color: "white" },
  subtitle: { fontSize: 16, color: 'white', marginVertical: 10 },
  button: { backgroundColor: 'orange', padding: 15, borderRadius: 10, marginTop: 20 },
  buttonText: { color: 'white', fontSize: 18 },
});
