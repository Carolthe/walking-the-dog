
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';

const COLORS = {
  primary: '#20CFCF',
  primaryDark: '#16B8B8',
  primaryLight: '#E9FAFA',
  navy: '#17233F',
  blue: '#2F73D9',
  muted: '#7D8795',
  border: '#E9EDF1',
  surface: '#F7F9FB',
  white: '#FFFFFF',
};

// DISPONIBILIDADE
const disponibilidade = [
  {
    dia: 'Seg',
    nome: 'Segunda-feira',
    numero: '30',
    horarios: ['09:00', '10:00', '14:00', '16:00'],
  },
  {
    dia: 'Ter',
    nome: 'Terça-feira',
    numero: '01',
    horarios: ['09:00', '11:00', '15:00', '17:00'],
  },
  {
    dia: 'Qua',
    nome: 'Quarta-feira',
    numero: '02',
    horarios: ['10:00', '11:00', '14:00', '16:00'],
  },
  {
    dia: 'Qui',
    nome: 'Quinta-feira',
    numero: '03',
    horarios: ['09:00', '12:00', '15:00'],
  },
  {
    dia: 'Sex',
    nome: 'Sexta-feira',
    numero: '04',
    horarios: ['09:00', '10:00', '14:00', '17:00'],
  },
  {
    dia: 'Sáb',
    nome: 'Sábado',
    numero: '05',
    horarios: ['10:00', '11:00', '15:00'],
  },
  {
    dia: 'Dom',
    nome: 'Domingo',
    numero: '06',
    horarios: [],
  },
];

// DURAÇÕES E PREÇOS
const duracoes = [
  { minutos: 50, preco: 5 },
  { minutos: 80, preco: 7 },
  { minutos: 120, preco: 10 },
];

export default function PerfilIndividualDogWalker() {
  const router = useRouter();

  const { walker } = useLocalSearchParams();

  // RECEBER DADOS DO DOG WALKER
  let dogWalker = {};

  try {
    dogWalker = walker ? JSON.parse(walker) : {};
  } catch (error) {
    console.error('Erro ao carregar dog walker:', error);
  }

  // ESTADOS
  const [diaSelecionado, setDiaSelecionado] = useState(0);
  const [horarioSelecionado, setHorarioSelecionado] = useState(null);
  const [duracaoSelecionada, setDuracaoSelecionada] = useState(50);

  // INFORMAÇÕES DO DOG WALKER
  const nome = dogWalker.name || 'Sofia Martins';
  const idade = dogWalker.age || 26;
  const avaliacao = dogWalker.rating || 4.9;
  const passeios = dogWalker.walks || 128;

  const fotoPrincipal =
    dogWalker.image || 'https://i.pravatar.cc/500?img=47';

  const segundaFoto =
    dogWalker.secondImage || 'https://i.pravatar.cc/500?img=48';

  const descricao =
    dogWalker.fullDescription ||
    `${nome} é uma pessoa apaixonada por animais, com experiência em passeios de cães de diferentes portes e personalidades. O seu objetivo é proporcionar passeios seguros, divertidos e cheios de carinho, respeitando sempre o ritmo e as necessidades de cada cão.`;

  const diaAtual = disponibilidade[diaSelecionado];

  const duracaoAtual = duracoes.find(
    (item) => item.minutos === duracaoSelecionada
  );

  // VOLTAR À LISTA DE DOG WALKERS
  const voltarPerfilDogWalker = () => {
    router.replace('/pags/PerfilDogWalker');
  };

  // SELECIONAR DIA
  const selecionarDia = (index) => {
    setDiaSelecionado(index);
    setHorarioSelecionado(null);
  };

  // CONTINUAR PARA PAGAMENTO

  // CONTINUAR PARA PAGAMENTO

  // CONTINUAR PARA PAGAMENTO
  const continuarPagamento = () => {
    if (!horarioSelecionado) {
      Alert.alert(
        'Escolha um horário',
        'Selecione um dos horários disponíveis para continuar.'
      );
      return;
    }

    // Abrir a página de pagamento e enviar os dados
    router.push({
      pathname: '/pags/Pagamento',
      params: {
        dogWalkerName: String(nome),
        valor: String(duracaoAtual.preco),
        duracao: String(duracaoAtual.minutos),
        dia: String(diaAtual.nome),
        horario: String(horarioSelecionado),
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
            style={styles.backButton}
            onPress={voltarPerfilDogWalker}
            activeOpacity={0.75}
          >
            <Ionicons
              name="chevron-back"
              size={24}
              color={COLORS.navy}
            />
          </TouchableOpacity>

          <Text style={styles.logo}>
            AuGo!
          </Text>

          <View style={styles.headerSpace} />
        </View>

        {/* FOTOGRAFIAS */}

        <View style={styles.photosContainer}>
          <Image
            source={{ uri: fotoPrincipal }}
            style={styles.mainPhoto}
          />

          <Image
            source={{ uri: segundaFoto }}
            style={styles.secondPhoto}
          />

          <View style={styles.photoBadge}>
            <Ionicons
              name="checkmark-circle"
              size={15}
              color="#FFFFFF"
            />

            <Text style={styles.photoBadgeText}>
              Perfil verificado
            </Text>
          </View>
        </View>

        {/* INFORMAÇÕES PRINCIPAIS */}

        <View style={styles.profileHeader}>
          <View style={styles.nameContainer}>
            <Text style={styles.name}>
              {nome}
            </Text>

            <View style={styles.verifiedIcon}>
              <Ionicons
                name="checkmark-circle"
                size={21}
                color={COLORS.primaryDark}
              />
            </View>
          </View>

          <Text style={styles.age}>
            {idade} anos · Dog Walker
          </Text>

          <View style={styles.statsContainer}>
            <View style={styles.stat}>
              <Ionicons
                name="star"
                size={17}
                color="#FFB800"
              />

              <Text style={styles.statValue}>
                {Number(avaliacao).toFixed(1)}
              </Text>

              <Text style={styles.statLabel}>
                Avaliação
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.stat}>
              <Ionicons
                name="walk-outline"
                size={18}
                color={COLORS.primaryDark}
              />

              <Text style={styles.statValue}>
                {passeios}
              </Text>

              <Text style={styles.statLabel}>
                Passeios
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.stat}>
              <Ionicons
                name="shield-checkmark-outline"
                size={18}
                color={COLORS.primaryDark}
              />

              <Text style={styles.statValue}>
                Verificado
              </Text>

              <Text style={styles.statLabel}>
                AuGo!
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.separator} />

        {/* SOBRE */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Sobre mim
          </Text>

          <Text style={styles.description}>
            {descricao}
          </Text>
        </View>

        {/* EXPERIÊNCIA */}

        <View style={styles.experienceCard}>
          <View style={styles.experienceIcon}>
            <Ionicons
              name="heart"
              size={22}
              color={COLORS.primaryDark}
            />
          </View>

          <View style={styles.experienceInfo}>
            <Text style={styles.experienceTitle}>
              Passeios com carinho
            </Text>

            <Text style={styles.experienceDescription}>
              Cada cão é especial. Os passeios são adaptados
              ao ritmo, energia e necessidades do seu patudo.
            </Text>
          </View>
        </View>

        <View style={styles.separator} />

        {/* DISPONIBILIDADE */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Disponibilidade
          </Text>

          <Text style={styles.sectionSubtitle}>
            Escolha o dia em que pretende realizar o passeio.
          </Text>

          <View style={styles.daysContainer}>
            {disponibilidade.map((item, index) => {
              const selecionado = diaSelecionado === index;
              const indisponivel = item.horarios.length === 0;

              return (
                <TouchableOpacity
                  key={item.dia}
                  disabled={indisponivel}
                  onPress={() => selecionarDia(index)}
                  activeOpacity={0.75}
                  style={[
                    styles.dayButton,
                    selecionado && styles.daySelected,
                    indisponivel && styles.dayDisabled,
                  ]}
                >
                  <Text
                    style={[
                      styles.dayName,
                      selecionado && styles.dayTextSelected,
                      indisponivel && styles.disabledText,
                    ]}
                  >
                    {item.dia}
                  </Text>

                  <Text
                    style={[
                      styles.dayNumber,
                      selecionado && styles.dayTextSelected,
                      indisponivel && styles.disabledText,
                    ]}
                  >
                    {item.numero}
                  </Text>

                  <View
                    style={[
                      styles.dayIndicator,
                      selecionado && styles.dayIndicatorSelected,
                    ]}
                  />
                </TouchableOpacity>
              );
            })}
          </View>

          {/* HORÁRIOS */}

          <View style={styles.scheduleHeader}>
            <Text style={styles.scheduleTitle}>
              Horários disponíveis
            </Text>

            <Text style={styles.selectedDay}>
              {diaAtual.nome}
            </Text>
          </View>

          {diaAtual.horarios.length > 0 ? (
            <View style={styles.hoursContainer}>
              {diaAtual.horarios.map((hora) => {
                const selecionado = horarioSelecionado === hora;

                return (
                  <TouchableOpacity
                    key={hora}
                    style={[
                      styles.hourButton,
                      selecionado && styles.hourSelected,
                    ]}
                    onPress={() => setHorarioSelecionado(hora)}
                    activeOpacity={0.75}
                  >
                    <Ionicons
                      name="time-outline"
                      size={15}
                      color={
                        selecionado
                          ? '#FFFFFF'
                          : COLORS.primaryDark
                      }
                    />

                    <Text
                      style={[
                        styles.hourText,
                        selecionado && styles.hourTextSelected,
                      ]}
                    >
                      {hora}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ) : (
            <View style={styles.emptySchedule}>
              <Ionicons
                name="calendar-outline"
                size={23}
                color={COLORS.muted}
              />

              <Text style={styles.emptyScheduleText}>
                Não existem horários disponíveis neste dia.
              </Text>
            </View>
          )}
        </View>

        <View style={styles.separator} />

        {/* DURAÇÃO */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Duração do passeio
          </Text>

          <Text style={styles.sectionSubtitle}>
            Quanto tempo gostaria que o passeio durasse?
          </Text>

          <View style={styles.durationContainer}>
            {duracoes.map((item) => {
              const selecionado =
                duracaoSelecionada === item.minutos;

              return (
                <TouchableOpacity
                  key={item.minutos}
                  style={[
                    styles.durationCard,
                    selecionado && styles.durationSelected,
                  ]}
                  onPress={() =>
                    setDuracaoSelecionada(item.minutos)
                  }
                  activeOpacity={0.75}
                >
                  {selecionado && (
                    <View style={styles.durationCheck}>
                      <Ionicons
                        name="checkmark"
                        size={12}
                        color="#FFFFFF"
                      />
                    </View>
                  )}

                  <Ionicons
                    name="walk-outline"
                    size={23}
                    color={
                      selecionado
                        ? COLORS.primaryDark
                        : COLORS.muted
                    }
                  />

                  <Text
                    style={[
                      styles.durationMinutes,
                      selecionado && styles.durationTextSelected,
                    ]}
                  >
                    {item.minutos} min
                  </Text>

                  <Text
                    style={[
                      styles.durationPrice,
                      selecionado && styles.durationTextSelected,
                    ]}
                  >
                    {item.preco.toFixed(2).replace('.', ',')} €
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* RESUMO DA ESCOLHA */}

        <View style={styles.bookingSummary}>
          <Text style={styles.bookingSummaryTitle}>
            Resumo do passeio
          </Text>

          <View style={styles.bookingRow}>
            <Text style={styles.bookingLabel}>
              Dog Walker
            </Text>

            <Text style={styles.bookingValue}>
              {nome}
            </Text>
          </View>

          <View style={styles.bookingRow}>
            <Text style={styles.bookingLabel}>
              Dia
            </Text>

            <Text style={styles.bookingValue}>
              {diaAtual.nome}
            </Text>
          </View>

          <View style={styles.bookingRow}>
            <Text style={styles.bookingLabel}>
              Horário
            </Text>

            <Text style={styles.bookingValue}>
              {horarioSelecionado || 'Por selecionar'}
            </Text>
          </View>

          <View style={styles.bookingRow}>
            <Text style={styles.bookingLabel}>
              Duração
            </Text>

            <Text style={styles.bookingValue}>
              {duracaoAtual.minutos} minutos
            </Text>
          </View>

          <View style={styles.bookingDivider} />

          <View style={styles.bookingTotal}>
            <Text style={styles.bookingTotalLabel}>
              Total
            </Text>

            <Text style={styles.bookingTotalPrice}>
              {duracaoAtual.preco.toFixed(2).replace('.', ',')} €
            </Text>
          </View>
        </View>

        {/* BOTÃO CONTINUAR */}

        <TouchableOpacity
          style={styles.continueButton}
          onPress={continuarPagamento}
          activeOpacity={0.85}
        >
          <Text style={styles.continueButtonText}>
            Continuar para pagamento
          </Text>

          <Ionicons
            name="arrow-forward"
            size={21}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        {/* FOOTER */}

        <View style={styles.footer}>
          <Ionicons
            name="shield-checkmark-outline"
            size={15}
            color={COLORS.primaryDark}
          />

          <Text style={styles.footerText}>
            Reserve com confiança através da AuGo!
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  content: {
    paddingBottom: 35,
  },

  // HEADER

  header: {
    height: 65,
    paddingHorizontal: 21,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    fontSize: 32,
    fontWeight: '900',
    color: COLORS.primaryDark,
    letterSpacing: -1.5,
  },

  logoDot: {
    color: COLORS.navy,
  },

  headerSpace: {
    width: 42,
  },

  // FOTOGRAFIAS

  photosContainer: {
    height: 230,
    marginHorizontal: 18,
    marginTop: 10,
    flexDirection: 'row',
    gap: 9,
    position: 'relative',
  },

  mainPhoto: {
    flex: 1.5,
    height: '100%',
    borderRadius: 20,
    backgroundColor: COLORS.surface,
  },

  secondPhoto: {
    flex: 1,
    height: '100%',
    borderRadius: 20,
    backgroundColor: COLORS.surface,
  },

  photoBadge: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: COLORS.primaryDark,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  photoBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  // PERFIL

  profileHeader: {
    paddingHorizontal: 22,
    paddingTop: 21,
    paddingBottom: 20,
  },

  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  name: {
    fontSize: 25,
    fontWeight: '900',
    color: COLORS.navy,
    letterSpacing: -0.6,
  },

  verifiedIcon: {
    marginLeft: 7,
  },

  age: {
    marginTop: 5,
    fontSize: 14,
    color: COLORS.muted,
  },

  statsContainer: {
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderRadius: 16,
    backgroundColor: COLORS.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },

  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },

  statValue: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.navy,
  },

  statLabel: {
    fontSize: 10,
    color: COLORS.muted,
  },

  statDivider: {
    width: 1,
    height: 35,
    backgroundColor: COLORS.border,
  },

  separator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: 21,
    marginVertical: 19,
  },

  // SECÇÕES

  section: {
    paddingHorizontal: 22,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.navy,
    letterSpacing: -0.4,
  },

  sectionSubtitle: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.muted,
  },

  description: {
    marginTop: 11,
    fontSize: 14,
    lineHeight: 23,
    color: '#606B79',
  },

  // EXPERIÊNCIA

  experienceCard: {
    marginHorizontal: 18,
    marginTop: 7,
    padding: 15,
    borderRadius: 17,
    backgroundColor: COLORS.primaryLight,
    flexDirection: 'row',
    alignItems: 'center',
  },

  experienceIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  experienceInfo: {
    flex: 1,
    marginLeft: 12,
  },

  experienceTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.navy,
  },

  experienceDescription: {
    marginTop: 4,
    fontSize: 11,
    lineHeight: 17,
    color: '#65717D',
  },

  // DIAS

  daysContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 19,
    gap: 5,
  },

  dayButton: {
    flex: 1,
    height: 77,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },

  daySelected: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primaryDark,
    borderWidth: 1.5,
  },

  dayDisabled: {
    backgroundColor: '#F5F6F7',
    borderColor: '#F0F1F2',
    opacity: 0.55,
  },

  dayName: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.muted,
  },

  dayNumber: {
    fontSize: 17,
    fontWeight: '900',
    color: COLORS.navy,
  },

  dayTextSelected: {
    color: COLORS.primaryDark,
  },

  disabledText: {
    color: '#ADB3BA',
  },

  dayIndicator: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    opacity: 0,
  },

  dayIndicatorSelected: {
    opacity: 1,
  },

  // HORÁRIOS

  scheduleHeader: {
    marginTop: 23,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  scheduleTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.navy,
  },

  selectedDay: {
    fontSize: 11,
    color: COLORS.primaryDark,
    fontWeight: '700',
  },

  hoursContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 13,
  },

  hourButton: {
    width: '30%',
    minHeight: 43,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  hourSelected: {
    backgroundColor: COLORS.primaryDark,
    borderColor: COLORS.primaryDark,
  },

  hourText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.navy,
  },

  hourTextSelected: {
    color: '#FFFFFF',
  },

  emptySchedule: {
    marginTop: 13,
    padding: 17,
    borderRadius: 13,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    gap: 7,
  },

  emptyScheduleText: {
    fontSize: 12,
    color: COLORS.muted,
    textAlign: 'center',
  },

  // DURAÇÃO

  durationContainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 17,
  },

  durationCard: {
    flex: 1,
    minHeight: 112,
    paddingVertical: 14,
    paddingHorizontal: 5,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    position: 'relative',
  },

  durationSelected: {
    borderColor: COLORS.primaryDark,
    borderWidth: 1.5,
    backgroundColor: COLORS.primaryLight,
  },

  durationCheck: {
    position: 'absolute',
    top: 7,
    right: 7,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },

  durationMinutes: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.navy,
  },

  durationPrice: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.muted,
  },

  durationTextSelected: {
    color: COLORS.primaryDark,
  },

  // RESUMO

  bookingSummary: {
    marginHorizontal: 18,
    marginTop: 27,
    padding: 18,
    borderRadius: 19,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  bookingSummaryTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.navy,
    marginBottom: 15,
  },

  bookingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 10,
  },

  bookingLabel: {
    fontSize: 12,
    color: COLORS.muted,
  },

  bookingValue: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'right',
    flexShrink: 1,
  },

  bookingDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 7,
  },

  bookingTotal: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 5,
  },

  bookingTotalLabel: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.navy,
  },

  bookingTotalPrice: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.primaryDark,
  },

  // BOTÃO

  continueButton: {
    marginHorizontal: 18,
    marginTop: 20,
    height: 56,
    borderRadius: 15,
    backgroundColor: COLORS.blue,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    elevation: 3,
    shadowColor: COLORS.blue,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 7,
  },

  continueButtonText: {
    fontSize: 15,
    fontWeight: '900',
    color: '#FFFFFF',
  },

  footer: {
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },

  footerText: {
    fontSize: 11,
    color: COLORS.muted,
  },
});
