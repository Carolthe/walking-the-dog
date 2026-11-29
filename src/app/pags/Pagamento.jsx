import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function Pagamento() {
  const router = useRouter();

  // Expo Router recebe os parâmetros desta forma
  const params = useLocalSearchParams();

  const dogWalkerName = params.dogWalkerName || 'Dog Walker';
  const valor = Number(params.valor || 5);
  const duracao = Number(params.duracao || 50);

  const [metodo, setMetodo] = useState('mbway');

  const [numeroCartao, setNumeroCartao] = useState('');
  const [validade, setValidade] = useState('');
  const [cvv, setCvv] = useState('');
  const [nomeCartao, setNomeCartao] = useState('');

  const finalizarPagamento = () => {
    if (metodo === 'mbway') {
      Alert.alert(
        'MB WAY',
        'O pedido de pagamento será enviado para o seu MB WAY.'
      );
      return;
    }

    if (metodo === 'multibanco') {
      Alert.alert(
        'Multibanco',
        'A referência Multibanco será gerada após confirmar a reserva.'
      );
      return;
    }

    if (
      !numeroCartao ||
      !validade ||
      !cvv ||
      !nomeCartao
    ) {
      Alert.alert(
        'Dados incompletos',
        'Preencha todos os dados do cartão para continuar.'
      );
      return;
    }

    Alert.alert(
      'Pagamento',
      'Pagamento preparado com sucesso!'
    );
  };

  const MetodoPagamento = ({
    id,
    icon,
    title,
    description,
  }) => {
    const selecionado = metodo === id;

    return (
      <TouchableOpacity
        style={[
          styles.paymentMethod,
          selecionado && styles.paymentMethodSelected,
        ]}
        onPress={() => setMetodo(id)}
        activeOpacity={0.85}
      >
        <View
          style={[
            styles.methodIcon,
            selecionado && styles.methodIconSelected,
          ]}
        >
          <Ionicons
            name={icon}
            size={24}
            color={selecionado ? '#FFFFFF' : '#20CFCF'}
          />
        </View>

        <View style={styles.methodInfo}>
          <Text style={styles.methodTitle}>
            {title}
          </Text>

          <Text style={styles.methodDescription}>
            {description}
          </Text>
        </View>

        <View
          style={[
            styles.radio,
            selecionado && styles.radioSelected,
          ]}
        >
          {selecionado && (
            <View style={styles.radioInner} />
          )}
        </View>
      </TouchableOpacity>
    );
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
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color="#17233F"
            />
          </TouchableOpacity>

          <Text style={styles.logo}>
            AuGo!
          </Text>

          <View style={styles.headerPlaceholder} />

        </View>

        {/* TÍTULO */}
        <View style={styles.titleContainer}>

          <Text style={styles.title}>
            Finalizar pagamento
          </Text>

          <Text style={styles.subtitle}>
            Escolha como pretende pagar o passeio.
          </Text>

        </View>

        {/* RESUMO */}
        <View style={styles.summaryCard}>

          <View style={styles.summaryTop}>

            <View style={styles.walkIcon}>
              <Ionicons
                name="paw"
                size={25}
                color="#FFFFFF"
              />
            </View>

            <View style={styles.summaryInfo}>

              <Text style={styles.summaryTitle}>
                Passeio com {dogWalkerName}
              </Text>

              <Text style={styles.summarySubtitle}>
                Passeio de {duracao} minutos
              </Text>

            </View>

          </View>

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              Serviço
            </Text>

            <Text style={styles.summaryValue}>
              Passeio
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              Duração
            </Text>

            <Text style={styles.summaryValue}>
              {duracao} min
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>
              Total
            </Text>

            <Text style={styles.totalValue}>
              {valor.toFixed(2).replace('.', ',')} €
            </Text>
          </View>

        </View>

        {/* MÉTODOS */}
        <Text style={styles.sectionTitle}>
          Método de pagamento
        </Text>

        <MetodoPagamento
          id="mbway"
          icon="phone-portrait-outline"
          title="MB WAY"
          description="Pagamento rápido através do MB WAY"
        />

        <MetodoPagamento
          id="multibanco"
          icon="business-outline"
          title="Multibanco"
          description="Pagamento através de referência Multibanco"
        />

        <MetodoPagamento
          id="card"
          icon="card-outline"
          title="Cartão bancário"
          description="Visa, Mastercard ou cartão de débito"
        />

        {/* FORMULÁRIO DO CARTÃO */}
        {metodo === 'card' && (
          <View style={styles.cardForm}>

            <Text style={styles.inputLabel}>
              Nome no cartão
            </Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="person-outline"
                size={19}
                color="#20CFCF"
              />

              <TextInput
                style={styles.input}
                placeholder="Nome completo"
                placeholderTextColor="#9A9EA6"
                value={nomeCartao}
                onChangeText={setNomeCartao}
                autoCapitalize="words"
              />
            </View>

            <Text style={styles.inputLabel}>
              Número do cartão
            </Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="card-outline"
                size={19}
                color="#20CFCF"
              />

              <TextInput
                style={styles.input}
                placeholder="0000 0000 0000 0000"
                placeholderTextColor="#9A9EA6"
                value={numeroCartao}
                onChangeText={setNumeroCartao}
                keyboardType="numeric"
                maxLength={19}
              />
            </View>

            <View style={styles.rowInputs}>

              <View style={styles.smallInputWrapper}>

                <Text style={styles.inputLabel}>
                  Validade
                </Text>

                <View style={styles.inputContainer}>
                  <Ionicons
                    name="calendar-outline"
                    size={18}
                    color="#20CFCF"
                  />

                  <TextInput
                    style={styles.input}
                    placeholder="MM/AA"
                    placeholderTextColor="#9A9EA6"
                    value={validade}
                    onChangeText={setValidade}
                    keyboardType="numeric"
                    maxLength={5}
                  />
                </View>

              </View>

              <View style={styles.smallInputWrapper}>

                <Text style={styles.inputLabel}>
                  CVV
                </Text>

                <View style={styles.inputContainer}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={18}
                    color="#20CFCF"
                  />

                  <TextInput
                    style={styles.input}
                    placeholder="123"
                    placeholderTextColor="#9A9EA6"
                    value={cvv}
                    onChangeText={setCvv}
                    keyboardType="numeric"
                    secureTextEntry
                    maxLength={4}
                  />
                </View>

              </View>

            </View>

          </View>
        )}

        {/* SEGURANÇA */}
        <View style={styles.securityBox}>

          <Ionicons
            name="shield-checkmark"
            size={23}
            color="#20CFCF"
          />

          <View style={styles.securityTextContainer}>

            <Text style={styles.securityTitle}>
              Pagamento seguro
            </Text>

            <Text style={styles.securityText}>
              Os seus dados de pagamento são protegidos
              e utilizados apenas para processar esta reserva.
            </Text>

          </View>

        </View>

        {/* PAGAR */}
        <TouchableOpacity
          style={styles.payButton}
          onPress={finalizarPagamento}
          activeOpacity={0.85}
        >
          <Text style={styles.payButtonText}>
            Pagar {valor.toFixed(2).replace('.', ',')} €
          </Text>

          <Ionicons
            name="arrow-forward"
            size={21}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        <Text style={styles.terms}>
          Ao continuar, aceita os termos de utilização
          e a política de privacidade da AuGo!.
        </Text>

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
    fontSize: 34,
    fontWeight: '900',
    color: '#20CFCF',
  },

  headerPlaceholder: {
    width: 42,
  },

  titleContainer: {
    paddingHorizontal: 22,
    marginTop: 10,
    marginBottom: 18,
  },

  title: {
    fontSize: 27,
    fontWeight: '900',
    color: '#17233F',
  },

  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#6E7480',
  },

  summaryCard: {
    marginHorizontal: 15,
    backgroundColor: '#DDF8F8',
    borderRadius: 21,
    padding: 17,
    marginBottom: 24,
  },

  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  walkIcon: {
    width: 52,
    height: 52,
    borderRadius: 17,
    backgroundColor: '#20CFCF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  summaryInfo: {
    flex: 1,
    marginLeft: 13,
  },

  summaryTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#17233F',
  },

  summarySubtitle: {
    marginTop: 3,
    fontSize: 12,
    color: '#646B76',
  },

  divider: {
    height: 1,
    backgroundColor: '#B9EAEA',
    marginVertical: 15,
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 7,
  },

  summaryLabel: {
    fontSize: 13,
    color: '#69717C',
  },

  summaryValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#17233F',
  },

  totalLabel: {
    fontSize: 17,
    fontWeight: '900',
    color: '#17233F',
  },

  totalValue: {
    fontSize: 22,
    fontWeight: '900',
    color: '#17233F',
  },

  sectionTitle: {
    marginHorizontal: 22,
    marginBottom: 12,
    fontSize: 20,
    fontWeight: '900',
    color: '#17233F',
  },

  paymentMethod: {
    marginHorizontal: 15,
    marginBottom: 10,
    minHeight: 76,
    padding: 13,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#E4E6E7',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
  },

  paymentMethodSelected: {
    borderColor: '#20CFCF',
    backgroundColor: '#F2FCFC',
  },

  methodIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: '#E7FAFA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  methodIconSelected: {
    backgroundColor: '#20CFCF',
  },

  methodInfo: {
    flex: 1,
    marginLeft: 12,
  },

  methodTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#17233F',
  },

  methodDescription: {
    marginTop: 3,
    fontSize: 11,
    color: '#777D87',
  },

  radio: {
    width: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#D2D5D6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  radioSelected: {
    borderColor: '#20CFCF',
  },

  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: '#20CFCF',
  },

  cardForm: {
    marginHorizontal: 15,
    marginBottom: 10,
    padding: 16,
    backgroundColor: '#F7F9F9',
    borderRadius: 19,
  },

  inputLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#17233F',
    marginBottom: 6,
    marginTop: 5,
  },

  inputContainer: {
    minHeight: 48,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E0E3E4',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },

  input: {
    flex: 1,
    marginLeft: 9,
    fontSize: 13,
    color: '#17233F',
  },

  rowInputs: {
    flexDirection: 'row',
    gap: 10,
  },

  smallInputWrapper: {
    flex: 1,
  },

  securityBox: {
    marginHorizontal: 15,
    marginTop: 8,
    padding: 15,
    borderRadius: 17,
    backgroundColor: '#F0FBFB',
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  securityTextContainer: {
    flex: 1,
    marginLeft: 10,
  },

  securityTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#17233F',
  },

  securityText: {
    marginTop: 3,
    fontSize: 11,
    lineHeight: 16,
    color: '#69717C',
  },

  payButton: {
    marginHorizontal: 15,
    marginTop: 18,
    height: 54,
    borderRadius: 14,
    backgroundColor: '#2F73D9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  payButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
    marginRight: 9,
  },

  terms: {
    marginHorizontal: 30,
    marginTop: 12,
    textAlign: 'center',
    fontSize: 10,
    lineHeight: 15,
    color: '#8A9098',
  },
});
