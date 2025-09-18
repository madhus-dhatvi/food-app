// App.js
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import MenuScreen from "./screens/MenuScreen";
import CartScreen from "./screens/CartScreen";
import FavoritesScreen from "./screens/FavoritesScreen";
import { AppProvider } from "./context/AppContext";
import CartIcon from "./components/CartIcon";
import FoodDetailScreen from "./screens/FoodDetailsScreen";
import StartScreenOne from "./screens/StartScreenOne";
import AuthScreen from "./screens/AuthScreen";
import HomeScreen from "./screens/HomeScreen";
import DeliverToScreen from "./screens/DeliverToScreen";
import OrderSummaryScreen from "./screens/OrderSummaryScreen";
import PaymentScreen from "./screens/PaymentScreen";
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === "Menu") iconName = "restaurant";
          else if (route.name === "Cart") iconName = "cart";
          else if (route.name === "Favorites") iconName = "heart";
          else if (route.name === "Home") iconName = "home";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Menu" component={MenuScreen} />
      {/* <Tab.Screen name="Cart" component={CartScreen} /> */}
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="StartScreen" component={StartScreenOne} options={{ headerShown: false }} />
          <Stack.Screen name="AuthScreen" component={AuthScreen} options={{ headerShown: false }} />
          <Stack.Screen
            name="HomeTabs"
            component={HomeTabs}
            options={{
              title: "Our Menu",
              headerRight: () => <CartIcon />
            }
            }
          />
          <Stack.Screen name="MenuScreen" component={MenuScreen} options={{
            title: "Our Menu",
            headerRight: () => <CartIcon />
          }
          } />
          <Stack.Screen name="CartScreen" component={CartScreen} />
          <Stack.Screen name="FoodDetails" component={FoodDetailScreen} />
          <Stack.Screen name="DeliverTo" component={DeliverToScreen} />
          <Stack.Screen name="OrderSummary" component={OrderSummaryScreen} />
          <Stack.Screen name="PaymentScreen" component={PaymentScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}

