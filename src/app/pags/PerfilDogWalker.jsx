
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const dogWalkers = [
  {
    id: '1',
    name: 'Sofia Martins',
    age: 26,
    rating: 4.9,
    walks: 128,
    description: 'Adoro cães e tenho experiência com passeios de todos os portes.',
    fullDescription: 'Sou apaixonada por animais desde pequena. Tenho experiência com cães de diferentes portes e personalidades. Gosto de proporcionar passeios divertidos, seguros e adaptados às necessidades de cada patudo.',
    image: 'https://i.pravatar.cc/300?img=47',
  },
  {
    id: '2',
    name: 'João Silva',
    age: 31,
    rating: 4.8,
    walks: 96,
    description: 'Passeios tranquilos, seguros e com muita diversão.',
    fullDescription: 'Gosto de passar tempo ao ar livre e de conhecer novos cães. Procuro adaptar cada passeio à personalidade e energia de cada animal.',
    image: 'https://i.pravatar.cc/300?img=12',
  },
  {
    id: '3',
    name: 'Ana Costa',
    age: 24,
    rating: 5.0,
    walks: 74,
    description: 'Apaixonada por animais e disponível para cuidar do seu melhor amigo.',
    fullDescription: 'Sou uma pessoa responsável e apaixonada por animais. Tenho especial gosto por passeios ao ar livre e por garantir que cada cão se sente confortável e seguro.',
    image: 'https://i.pravatar.cc/300?img=32',
  },
  {
    id: '4',
    name: 'Miguel Santos',
    age: 29,
    rating: 4.9,
    walks: 153,
    description: 'Experiência com cães pequenos, médios e grandes.',
    fullDescription: 'Tenho experiência com cães de vários tamanhos e temperamentos. A minha prioridade é proporcionar passeios seguros, divertidos e cheios de atenção.',
    image: 'https://i.pravatar.cc/300?img=11',
  },
];

export default function PerfilDogWalker() {
  const router = useRouter();

  // Voltar à página inicial
  const voltarInicio = () => {
    router.replace('/pags');
  };

  // Abrir o perfil individual selecionado
  const selecionarDogWalker = (walker) => {
    router.push({
      pathname: '/pags/PerfilIndividual',
      params: {
        walker: JSON.stringify(walker),
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={voltarInicio}
            style={styles.backButton}
            activeOpacity={0.8}
          >
            <Ionicons
              name="arrow-back"
              size={25}
              color="#17233F"
            />
          </TouchableOpacity>

          <Text style={styles.logo}>
            AuGo<Text style={styles.logoExclamation}>!</Text>
          </Text>

          <View style={styles.headerSpace} />
        </View>

        {/* TÍTULO */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>
            Escolha quem vai passear
          </Text>

          <Text style={styles.subtitle}>
            Encontre o dog walker perfeito para o seu cão.
          </Text>
        </View>

        {/* PREÇO */}
        <View style={styles.priceCard}>
          <View style={styles.priceIcon}>
            <Ionicons
              name="walk-outline"
              size={28}
              color="#20CFCF"
            />
          </View>

          <View style={styles.priceInfo}>
            <Text style={styles.priceTitle}>
              Passeio de 50 minutos
            </Text>

            <Text style={styles.priceDescription}>
              Um passeio completo e seguro
            </Text>
          </View>

          <Text style={styles.price}>
            5€
          </Text>
        </View>

        {/* LISTA DE DOG WALKERS */}
        <Text style={styles.sectionTitle}>
          Dog walkers disponíveis
        </Text>

        {dogWalkers.map((walker) => (
          <TouchableOpacity
            key={walker.id}
            style={styles.walkerCard}
            activeOpacity={0.85}
            onPress={() => selecionarDogWalker(walker)}
          >

            {/* FOTO */}
            <Image
              source={{ uri: walker.image }}
              style={styles.avatar}
            />

            {/* INFORMAÇÕES */}
            <View style={styles.walkerInfo}>

              <View style={styles.nameRow}>
                <Text style={styles.name}>
                  {walker.name}
                </Text>

                <Ionicons
                  name="checkmark-circle"
                  size={18}
                  color="#20CFCF"
                />
              </View>

              <Text style={styles.age}>
                {walker.age} anos
              </Text>

              <View style={styles.ratingRow}>
                <Ionicons
                  name="star"
                  size={15}
                  color="#FFB800"
                />

                <Text style={styles.rating}>
                  {walker.rating}
                </Text>

                <Text style={styles.walks}>
                  • {walker.walks} passeios
                </Text>
              </View>

              <Text
                style={styles.description}
                numberOfLines={2}
              >
                {walker.description}
              </Text>

            </View>

            {/* SETA */}
            <View style={styles.arrowContainer}>
              <Ionicons
                name="chevron-forward"
                size={23}
                color="#17233F"
              />
            </View>

          </TouchableOpacity>
        ))}

        {/* INFORMAÇÃO */}
        <View style={styles.infoBox}>
          <Ionicons
            name="shield-checkmark-outline"
            size={24}
            color="#20CFCF"
          />

          <Text style={styles.infoText}>
            Todos os nossos dog walkers são avaliados pela comunidade
            AuGo!
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  content: {
    paddingBottom: 35,
  },

  header: {
    height: 70,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F3F4F4',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    fontSize: 36,
    fontWeight: '900',
    color: '#20CFCF',
    letterSpacing: -1,
  },

  logoExclamation: {
    color: '#20CFCF',
  },

  headerSpace: {
    width: 42,
  },

  titleContainer: {
    paddingHorizontal: 22,
    marginTop: 12,
    marginBottom: 18,
  },

  title: {
    fontSize: 27,
    fontWeight: '900',
    color: '#17233F',
    lineHeight: 33,
  },

  subtitle: {
    marginTop: 7,
    fontSize: 15,
    color: '#697080',
    lineHeight: 21,
  },

  priceCard: {
    marginHorizontal: 15,
    backgroundColor: '#DDF8F8',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },

  priceIcon: {
    width: 52,
    height: 52,
    borderRadius: 17,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  priceInfo: {
    flex: 1,
    marginLeft: 13,
  },

  priceTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#17233F',
  },

  priceDescription: {
    marginTop: 3,
    fontSize: 12,
    color: '#697080',
  },

  price: {
    fontSize: 24,
    fontWeight: '900',
    color: '#17233F',
  },

  sectionTitle: {
    paddingHorizontal: 22,
    fontSize: 21,
    fontWeight: '900',
    color: '#17233F',
    marginBottom: 13,
  },

  walkerCard: {
    marginHorizontal: 15,
    marginBottom: 13,
    padding: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8EAEA',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.06,
    shadowRadius: 7,
    elevation: 2,
  },

  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#E6E6E6',
  },

  walkerInfo: {
    flex: 1,
    marginLeft: 13,
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  name: {
    fontSize: 17,
    fontWeight: '900',
    color: '#17233F',
    marginRight: 5,
  },

  age: {
    marginTop: 2,
    fontSize: 12,
    color: '#737985',
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },

  rating: {
    marginLeft: 4,
    fontSize: 12,
    fontWeight: '800',
    color: '#17233F',
  },

  walks: {
    marginLeft: 5,
    fontSize: 11,
    color: '#737985',
  },

  description: {
    marginTop: 5,
    fontSize: 11,
    lineHeight: 15,
    color: '#626A75',
    paddingRight: 5,
  },

  arrowContainer: {
    width: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },

  infoBox: {
    marginHorizontal: 15,
    marginTop: 10,
    padding: 15,
    borderRadius: 17,
    backgroundColor: '#F0FBFB',
    flexDirection: 'row',
    alignItems: 'center',
  },

  infoText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 12,
    lineHeight: 17,
    color: '#59616D',
  },
});
