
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
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

const COLORS = {
  primary: '#20CFCF',
  primaryDark: '#16B8B8',
  primaryLight: '#E9FAFA',
  navy: '#17233F',
  blue: '#2F73D9',
  muted: '#6E7480',
  border: '#E4E6E7',
  background: '#F7F9F9',
  white: '#FFFFFF',
};

export default function Pagamento() {
  const router = useRouter();

  // DADOS RECEBIDOS DA PÁGINA ANTERIOR
  const params = useLocalSearchParams();

  const dogWalkerName = params.dogWalkerName || 'Dog Walker';
  const valor = Number(params.valor || 5);
  const duracao = Number(params.duracao || 50);
  const dia = params.dia || 'Não selecionado';
  const horario = params.horario || 'Não selecionado';

  // ESTADOS
  const [metodo, setMetodo] = useState('mbway');

  const [numeroCartao, setNumeroCartao] = useState('');
  const [validade, setValidade] = useState('');
  const [cvv, setCvv] = useState('');
  const [nomeCartao, setNomeCartao] = useState('');

  // VOLTAR AO PERFIL INDIVIDUAL
  const voltarPerfil = () => {
    router.back();
  };

  // FORMATAR NÚMERO DO CARTÃO
  const formatarNumeroCartao = (texto) => {
    const numeros = texto.replace(/\D/g, '').slice(0, 16);

    setNumeroCartao(
      numeros.replace(/(.{4})/g, '$1 ').trim()
    );
  };

  // FORMATAR VALIDADE MM/AA
  const formatarValidade = (texto) => {
    const numeros = texto.replace(/\D/g, '').slice(0, 4);

    if (numeros.length > 2) {
      setValidade(
        `${numeros.slice(0, 2)}/${numeros.slice(2)}`
      );
    } else {
      setValidade(numeros);
    }
  };

  // VALIDAR CARTÃO
  const validarCartao = () => {
    const numeroLimpo = numeroCartao.replace(/\s/g, '');

    if (
      !nomeCartao.trim() ||
      numeroLimpo.length !== 16 ||
      validade.length !== 5 ||
      cvv.length < 3
    ) {
      Alert.alert(
        'Dados incompletos',
        'Verifique o nome, número do cartão, validade e CVV.'
      );
      return false;
    }

    const [mes, ano] = validade.split('/');

    const mesNumero = Number(mes);
    const anoNumero = Number(ano);

    if (mesNumero < 1 || mesNumero > 12 || !ano || ano.length !== 2) {
      Alert.alert(
        'Validade inválida',
        'Introduza uma data de validade no formato MM/AA.'
      );
      return false;
    }

    const agora = new Date();
    const anoAtual = agora.getFullYear() % 100;
    const mesAtual = agora.getMonth() + 1;

    if (
      anoNumero < anoAtual ||
      (anoNumero === anoAtual && mesNumero < mesAtual)
    ) {
      Alert.alert(
        'Cartão expirado',
        'O cartão introduzido está fora da validade.'
      );
      return false;
    }

    return true;
  };

  // FINALIZAR PAGAMENTO
  const finalizarPagamento = () => {
    if (!horario || horario === 'Não selecionado') {
      Alert.alert(
        'Reserva incompleta',
        'Não foi selecionado um horário para o passeio.'
      );
      return;
    }

    if (metodo === 'mbway') {
      Alert.alert(
        'MB WAY',
        `Será necessário confirmar o pagamento de ${valor.toFixed(2).replace('.', ',')} € na aplicação MB WAY.`,
        [{ text: 'OK' }]
      );
      return;
    }

    if (metodo === 'multibanco') {
      Alert.alert(
        'Multibanco',
        'A referência Multibanco será disponibilizada após a integração de um serviço de pagamentos.',
        [{ text: 'OK' }]
      );
      return;
    }

    if (metodo === 'card') {
      if (!validarCartao()) {
        return;
      }

      Alert.alert(
        'Dados validados',
        'Os dados do cartão foram preenchidos. Para processar o pagamento real, é necessário integrar um serviço de pagamentos.',
        [{ text: 'OK' }]
      );
    }
  };

  // COMPONENTE DOS MÉTODOS DE PAGAMENTO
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
            color={selecionado ? '#FFFFFF' : COLORS.primaryDark}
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
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
        >

          {/* HEADER */}

          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={voltarPerfil}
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

          {/* RESUMO DA RESERVA */}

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

              <Ionicons
                name="checkmark-circle"
                size={23}
                color={COLORS.primaryDark}
              />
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
                Dog Walker
              </Text>

              <Text style={styles.summaryValue}>
                {dogWalkerName}
              </Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>
                Dia
              </Text>

              <Text style={styles.summaryValue}>
                {dia}
              </Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>
                Horário
              </Text>

              <Text style={styles.summaryValue}>
                {horario}
              </Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>
                Duração
              </Text>

              <Text style={styles.summaryValue}>
                {duracao} minutos
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>
                Total a pagar
              </Text>

              <Text style={styles.totalValue}>
                {valor.toFixed(2).replace('.', ',')} €
              </Text>
            </View>
          </View>

          {/* MÉTODOS DE PAGAMENTO */}

          <Text style={styles.sectionTitle}>
            Método de pagamento
          </Text>

          <MetodoPagamento
            id="mbway"
            icon="phone-portrait-outline"
            title="MB WAY"
            description="Pagamento através da aplicação MB WAY"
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
              <Text style={styles.formTitle}>
                Dados do cartão
              </Text>

              <Text style={styles.inputLabel}>
                Nome no cartão
              </Text>

              <View style={styles.inputContainer}>
                <Ionicons
                  name="person-outline"
                  size={19}
                  color={COLORS.primaryDark}
                />

                <TextInput
                  style={styles.input}
                  placeholder="Nome completo"
                  placeholderTextColor="#9A9EA6"
                  value={nomeCartao}
                  onChangeText={setNomeCartao}
                  autoCapitalize="words"
                  autoCorrect={false}
                />
              </View>

              <Text style={styles.inputLabel}>
                Número do cartão
              </Text>

              <View style={styles.inputContainer}>
                <Ionicons
                  name="card-outline"
                  size={19}
                  color={COLORS.primaryDark}
                />

                <TextInput
                  style={styles.input}
                  placeholder="0000 0000 0000 0000"
                  placeholderTextColor="#9A9EA6"
                  value={numeroCartao}
                  onChangeText={formatarNumeroCartao}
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
                      color={COLORS.primaryDark}
                    />

                    <TextInput
                      style={styles.input}
                      placeholder="MM/AA"
                      placeholderTextColor="#9A9EA6"
                      value={validade}
                      onChangeText={formatarValidade}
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
                      color={COLORS.primaryDark}
                    />

                    <TextInput
                      style={styles.input}
                      placeholder="123"
                      placeholderTextColor="#9A9EA6"
                      value={cvv}
                      onChangeText={(text) =>
                        setCvv(text.replace(/\D/g, '').slice(0, 4))
                      }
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
              color={COLORS.primaryDark}
            />

            <View style={styles.securityTextContainer}>
              <Text style={styles.securityTitle}>
                Pagamento seguro
              </Text>

              <Text style={styles.securityText}>
                Os seus dados de pagamento devem ser processados
                através de um serviço de pagamentos seguro.
              </Text>
            </View>
          </View>

          {/* BOTÃO PAGAR */}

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
      </KeyboardAvoidingView>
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
    height: 70,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#F3F4F4',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    fontSize: 34,
    fontWeight: '900',
    color: COLORS.primary,
  },

  headerPlaceholder: {
    width: 42,
  },

  // TÍTULO

  titleContainer: {
    paddingHorizontal: 22,
    marginTop: 10,
    marginBottom: 18,
  },

  title: {
    fontSize: 27,
    fontWeight: '900',
    color: COLORS.navy,
  },

  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: COLORS.muted,
  },

  // RESUMO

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
    backgroundColor: COLORS.primary,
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
    color: COLORS.navy,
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
    marginTop: 9,
    gap: 10,
  },

  summaryLabel: {
    fontSize: 13,
    color: '#69717C',
  },

  summaryValue: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.navy,
    textAlign: 'right',
    flexShrink: 1,
  },

  totalLabel: {
    fontSize: 17,
    fontWeight: '900',
    color: COLORS.navy,
  },

  totalValue: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.navy,
  },

  // MÉTODOS

  sectionTitle: {
    marginHorizontal: 22,
    marginBottom: 12,
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.navy,
  },

  paymentMethod: {
    marginHorizontal: 15,
    marginBottom: 10,
    minHeight: 76,
    padding: 13,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
  },

  paymentMethodSelected: {
    borderColor: COLORS.primary,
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
    backgroundColor: COLORS.primary,
  },

  methodInfo: {
    flex: 1,
    marginLeft: 12,
  },

  methodTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.navy,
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
    borderColor: COLORS.primary,
  },

  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },

  // CARTÃO

  cardForm: {
    marginHorizontal: 15,
    marginBottom: 10,
    padding: 16,
    backgroundColor: COLORS.background,
    borderRadius: 19,
  },

  formTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.navy,
    marginBottom: 12,
  },

  inputLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 6,
    marginTop: 9,
  },

  inputContainer: {
    minHeight: 48,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E0E3E4',
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },

  input: {
    flex: 1,
    marginLeft: 9,
    fontSize: 13,
    color: COLORS.navy,
  },

  rowInputs: {
    flexDirection: 'row',
    gap: 10,
  },

  smallInputWrapper: {
    flex: 1,
  },

  // SEGURANÇA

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
    color: COLORS.navy,
  },

  securityText: {
    marginTop: 3,
    fontSize: 11,
    lineHeight: 16,
    color: '#69717C',
  },

  // BOTÃO

  payButton: {
    marginHorizontal: 15,
    marginTop: 18,
    height: 54,
    borderRadius: 14,
    backgroundColor: COLORS.blue,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  payButtonText: {
    color: COLORS.white,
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
