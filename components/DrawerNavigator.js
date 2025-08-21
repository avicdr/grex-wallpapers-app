import React, { useState } from "react";
import { Image } from "react-native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import HomeScreen from "../screens/HomeScreen";
import Wallpapers from "../screens/Wallpapers";
import CategoriesScreen from "../screens/CategoriesScreen";

const Drawer = createDrawerNavigator();

export function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        drawerContentContainerStyle: {
          backgroundColor: "#262626",
        },
        drawerLabelStyle: {
          fontSize: 18,
        },
        drawerContentStyle: {
          backgroundColor: "#262626",
        },
        headerStyle: {
          backgroundColor: "#262626",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
        drawerActiveTintColor: "white",
        drawerInactiveTintColor: "#616362",
      }}
    >
      <Drawer.Screen
        name="Home"
        component={HomeScreen}
        options={{
          drawerIcon: ({ focused }) => (
            <Image
              source={require("../assets/gx_logo.png")}
              style={{
                width: 50,
                height: 50,
                // tintColor: focused ? "" : "#616362",
              }}
            />
          ),
        }}
      />
      <Drawer.Screen
        name="Wallpapers"
        component={Wallpapers}
        options={{
          headerTitle: "Wallpapers",
          drawerItemStyle: { display: "none" },
        }}
      />
      <Drawer.Screen
        name="Categories"
        component={CategoriesScreen}
        options={({ navigation }) => ({
          drawerIcon: ({ focused }) => (
            <Image
              source={require("../assets/category.png")}
              style={{
                width: 40,
                height: 40,
                tintColor: focused ? "white" : "#616362", // Set the tintColor based on the focused state
              }}
            />
          ),
        })}
      />

      {/* Other Drawer.Screen components */}
    </Drawer.Navigator>
  );
}
