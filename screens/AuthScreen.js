import React, { useState } from 'react';
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';

export default function AuthScreen({ navigation }) {
  const [mode, setMode] = useState('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

const onSubmit = async () => {
  try {
    let url = "http://192.168.1.12:5000/api/auth";

    if (mode === "signup") {
      const res = await fetch(`${url}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Signup Successful! Please login.");
        setMode("signin");
      } else {
        alert(data.message || "Signup failed");
      }
    } else {
      const res = await fetch(`${url}/signin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("Login API Response:", data); // 👈 Debug log

      if (res.ok && data.user && data.user?._id) {
        // ✅ The fix: Convert values to strings before saving
        await AsyncStorage.setItem("userId", String(data.user._id));
        await AsyncStorage.setItem("token", String(data.token));

        alert("Login Successful");
        navigation.navigate("HomeTabs", { user: data.user });
      } else {
        alert(data.message || "Login failed");
      }
    }
  } catch (error) {
    console.log("Error:", error);
    alert("Something went wrong");
  }
};

  return (
    <View style={styles.container}>
      {/* Top Circle Image */}
      {/* <Image source={{ uri: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }} style={styles.topImage} /> */}
      {/* Tab Switch */}
      <View style={styles.tabRow}>
        <TouchableOpacity
          onPress={() => setMode('signin')}
          style={[styles.tab, mode === 'signin' && styles.activeTab]}
        >
          <Text style={[styles.tabText, mode === 'signin' && styles.activeTabText]}>
            Sign In
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setMode('signup')}
          style={[styles.tab, mode === 'signup' && styles.activeTab]}
        >
          <Text style={[styles.tabText, mode === 'signup' && styles.activeTabText]}>
            Sign Up
          </Text>
        </TouchableOpacity>
      </View>

      {/* Input Fields */}
      {mode === 'signup' && (
        <TextInput
          placeholder="Full Name"
          value={fullName}
          onChangeText={setFullName}
          style={styles.input}
        />
      )}
      <TextInput
        placeholder="Email Address"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
      />
      <TextInput
        placeholder="Enter Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />
      <TouchableOpacity>
        <Text style={styles.forgotPassword}>Forgot Password</Text>
      </TouchableOpacity>

      {/* Submit Button */}
      <TouchableOpacity style={styles.submitButton} onPress={onSubmit}>
        <Text style={styles.submitButtonText}>
          {mode === 'signin' ? 'Login' : 'Create Account'}
        </Text>
      </TouchableOpacity>

      {/* Divider */}
      <View style={styles.dividerContainer}>
        <View style={styles.line} />
        <Text style={styles.orText}>OR</Text>
        <View style={styles.line} />
      </View>

      {/* Social Icons */}
      <Text style={styles.signInUsing}>Sign in Using</Text>
      <View style={styles.socialIcons}>
        <Image source={{ uri: 'https://images.unsplash.com/photo-1678483789109-023aeb636fcb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGdvZ2dsZSUyMGljb258ZW58MHx8MHx8fDA%3D' }} style={styles.icon} />
        <Image source={{ uri: 'https://images.unsplash.com/photo-1662947851950-2a8090a016d7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZmFjZWJvb2slMjBpY29ufGVufDB8fDB8fHww' }} style={styles.icon} />
        <Image source={{ uri: 'https://images.unsplash.com/photo-1611605698335-8b1569810432?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }} style={styles.icon} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 80,
    backgroundColor: 'white',
  },
  topImage: {
    width: 200,
    height: 100,

  },
  tabRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  tab: {
    padding: 10,
    marginHorizontal: 10,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: 'orange',
  },
  tabText: {
    fontSize: 18,
    color: 'gray',
  },
  activeTabText: {
    color: 'orange',
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  forgotPassword: {
    textAlign: 'right',
    color: 'gray',
    marginBottom: 10,
  },
  submitButton: {
    backgroundColor: 'orange',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#ccc',
  },
  orText: {
    marginHorizontal: 10,
    color: 'gray',
    fontWeight: 'bold',
  },
  signInUsing: {
    textAlign: 'center',
    marginBottom: 10,
    color: 'gray',
  },
  socialIcons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },
  icon: {
    width: 70,
    height: 80,
    marginHorizontal: 10,
    resizeMode: 'contain',
  },
});
