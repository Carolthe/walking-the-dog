import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

export default function Rating() {
  return (
    <View style={styles.container}>
      <View style={styles.avatars}>
        <View style={styles.avatar} />
        <View style={[styles.avatar, styles.overlap]} />
        <View style={[styles.avatar, styles.overlap]} />
        <View style={[styles.avatar, styles.overlap]} />
      </View>

      <View>
        <View style={styles.stars}>
          <FontAwesome name="star" size={15} color="#F6B500" />
          <FontAwesome name="star" size={15} color="#F6B500" />
          <FontAwesome name="star" size={15} color="#F6B500" />
          <FontAwesome name="star" size={15} color="#F6B500" />
          <FontAwesome name="star" size={15} color="#F6B500" />
        </View>

        <Text style={styles.text}>
          <Text style={styles.bold}>4.8</Text> Média de avaliação dos cuidados</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 25,
    flexDirection: "row",
    alignItems: "center",
  },

  avatars: {
    flexDirection: "row",
    marginRight: 15,
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#DDD",
    borderWidth: 2,
    borderColor: "#FFF",
  },

  overlap: {
    marginLeft: -12,
  },

  stars: {
    flexDirection: "row",
    marginBottom: 5,
  },

  text: {
    color: "#666",
    fontSize: 13,
    
  },

  bold: {
    fontWeight: "700",
  },
});