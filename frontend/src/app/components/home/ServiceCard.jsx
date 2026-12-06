import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from "react-native";

import {
  MaterialCommunityIcons,
  Ionicons,
  Feather,
} from "@expo/vector-icons";
import { useRouter } from "expo-router";

const Option = ({ title, icon, active }) => (
  <TouchableOpacity
    style={[
      styles.option,
      active && { backgroundColor: "#D9FFF6" },
    ]}
  >
    {icon}
    <Text style={styles.optionText}>{title}</Text>
  </TouchableOpacity>
);

export default function ServiceCard() {

  const router = useRouter();

  const continuar = () => {
    router.push("/pags/PerfilDogWalker");
  };

  return (
    <View style={styles.card}>
      <View style={styles.grid}>
        <Option
          title="Passeio"
          active
          icon={<MaterialCommunityIcons name="paw" size={35} />}
        />

        <Option
          title="Busca em Casa"
          icon={<Ionicons name="home-outline" size={35} />}
        />

        {/* <Option
          title="Adestramento"
          icon={<MaterialCommunityIcons name="dog-side" size={35} />}
        />

        <Option
          title="Pet Sitter"
          icon={<MaterialCommunityIcons name="dog" size={35} />}
        /> */}
      </View>

      <View style={styles.input}>
        <Feather name="calendar" size={20} color="#28D5D5" />
        <TextInput
          placeholder="dd/mm/aaaa"
          style={styles.textInput}
        />
      </View>
      <View style={styles.input}>
        <Ionicons name="time-outline" size={20} color="#28D5D5" />
        <TextInput
          placeholder="10:30"
          style={styles.textInput}
        />
      </View>

      <View style={styles.input}>
        <Ionicons
          name="location-outline"
          size={20}
          color="#28D5D5"
        />
        <TextInput
          placeholder="Aonde buscar o pet?"
          style={styles.textInput}
        />
      </View>
      <View style={styles.input}>
        <Ionicons
          name="location-outline"
          size={20}
          color="#28D5D5"
        />
        <TextInput
          placeholder="Região do passeio"
          style={styles.textInput}
        />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={continuar}
        activeOpacity={0.85}
      >
        <Text style={styles.buttonText}>Continuar →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#28D5D5",
    borderRadius: 20,
    padding: 15,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  option: {
    width: "48%",
    height: 110,
    backgroundColor: "#FFF",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  optionText: {
    marginTop: 10,
    fontWeight: "600",
  },

  input: {
    height: 55,
    backgroundColor: "#FFF",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginTop: 10,
  },

  textInput: {
    flex: 1,
    marginLeft: 10,
  },

  button: {
    marginTop: 18,
    height: 55,
    backgroundColor: "#2E73D7",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#FFF",
    fontSize: 17,
    fontWeight: "700",
  },
});