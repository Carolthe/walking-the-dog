import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>AuGo!</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Contactar</Text>
      </TouchableOpacity>

      {/* <TouchableOpacity>
        <Feather name="menu" size={28} color="#222" />
      </TouchableOpacity> */}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    height: 80,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  logo: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#28D5D5",
  },

  button: {
    backgroundColor: "#28D5D5",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 30,
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "700",
  },
});