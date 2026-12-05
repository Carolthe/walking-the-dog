import Header from "../app/components/Header";
import ServiceCard from "../app/components/home/ServiceCard";
import InfoCard from "../app/components/home/InfoCard";
import Rating from "../app/components/home/Rating";
import {
  SafeAreaView,
  ScrollView,
  Text,
  StyleSheet,
} from "react-native";


export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      <Header />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>
          Passeio de cães em Portugal, encontre pessoas na sua zona.
        </Text>

        <Text style={styles.subtitle}>
          Profissionais verificados, seguro pet e suporte AuGo em cada atendimento.
        </Text>

        <Rating />

        <ServiceCard />

        <Text style={styles.section}>
          Como funciona a AuGo!
        </Text>

        <InfoCard
          emoji="🙋‍♀️🐶"
          title="1. Escolha o dog walker ideal"
          description="Veja profissionais verificados disponíveis na sua região e escolha quem passeará com o seu cão."
        />

        <InfoCard
          emoji="📅🐕"
          background="#F6E7E1"
          title="2. Agende em poucos passos"
          description="Escolha a data, horário e confirme o passeio rapidamente."
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },

  content: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    paddingBottom: 40,
  },

  title: {
    fontSize: 34,
    fontWeight: "700",
    color: "#16213E",
    lineHeight: 42,
  },

  subtitle: {
    marginTop: 15,
    fontSize: 16,
    color: "#555",
    lineHeight: 24,
  },

  section: {
    marginVertical: 35,
    textAlign: "center",
    fontSize: 30,
    fontWeight: "700",
    color: "#16213E",
  },
});