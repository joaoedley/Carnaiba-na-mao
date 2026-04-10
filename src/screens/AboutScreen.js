import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Linking } from 'react-native';
import { COLORS } from '../utils/constants';

const AboutScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Sobre o Aplicativo</Text>
          <Text style={styles.subtitle}>Carnaíba na Mão</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>O que é?</Text>
          <Text style={styles.paragraph}>
            O "Carnaíba na Mão" é uma iniciativa para facilitar a comunicação entre os moradores de Carnaíba e a prefeitura. 
            Através dele, você pode reportar problemas na sua rua de forma rápida e prática.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Como funciona?</Text>
          <Text style={styles.paragraph}>
            1. Escolha o tipo de problema que deseja reportar.{"\n"}
            2. Descreva o ocorrido e anexe uma foto.{"\n"}
            3. O aplicativo enviará sua localização GPS automaticamente.{"\n"}
            4. Ao confirmar, o WhatsApp abrirá com uma mensagem pronta para o setor responsável da prefeitura.
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Desenvolvido para melhorar nossa cidade.</Text>
          <Text style={styles.version}>Versão 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContent: {
    padding: 20,
    flexGrow: 1,
  },
  header: {
    marginBottom: 30,
    marginTop: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.primary,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.secondary,
    opacity: 0.8,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.darkGray,
    marginBottom: 10,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.darkGray,
    opacity: 0.8,
  },
  footer: {
    marginTop: 'auto',
    alignItems: 'center',
    paddingVertical: 20,
  },
  footerText: {
    fontSize: 14,
    color: COLORS.darkGray,
    fontStyle: 'italic',
  },
  version: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
  },
});

export default AboutScreen;
