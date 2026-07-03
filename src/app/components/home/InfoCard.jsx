import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function InfoCard({
  emoji,
  title,
  description,
  background = "#DDF7F7",
}) {
  return (
    <View style={[styles.card, { backgroundColor: background }]}>
      <Text style={styles.emoji}>{emoji}</Text>

      <Text style={styles.title}>{title}</Text>

      <Text style={styles.description}>
        {description}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 25,
    padding: 25,
    alignItems: "center",
    marginBottom: 20,
  },

  emoji: {
    fontSize: 45,
    marginBottom: 15,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    color: "#16213E",
  },

  description: {
    marginTop: 10,
    textAlign: "center",
    color: "#555",
    lineHeight: 24,
    fontSize: 16,
  },
});