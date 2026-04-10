import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, Image } from 'react-native';
import { LucideHardHat, LucideLightbulb, LucideTrash2, LucideAlertTriangle, LucideInfo } from 'lucide-react-native';
import { COLORS } from '../utils/constants';

const HomeScreen = ({ navigation }) => {
  const categories = [
    {
      id: 'buraco',
      label: 'Denunciar buraco na rua',
      icon: LucideHardHat,
      color: COLORS.accent, // Vermelho
    },
    {
      id: 'lampada',
      label: 'Solicitar troca de lâmpada',
      icon: LucideLightbulb,
      color: COLORS.warning, // Amarelo/Dourado
    },
    {
      id: 'lixo',
      label: 'Avisar sobre lixo acumulado',
      icon: LucideTrash2,
      color: COLORS.secondary, // Azul
    },
    {
      id: 'outros',
      label: 'Outros problemas',
      icon: LucideAlertTriangle,
      color: COLORS.darkGray, // Cinza
    },
  ];

  const handleCategoryPress = (category) => {
    navigation.navigate('Report', { category: category.label });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Image 
              source={require('../../assets/logo.png')} 
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.title}>Carnaíba na Mão</Text>
          <Text style={styles.subtitle}>Como podemos ajudar sua cidade hoje?</Text>
        </View>

        <View style={styles.grid}>
          {categories.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.card, { borderLeftColor: item.color }]}
              onPress={() => handleCategoryPress(item)}
              activeOpacity={0.7}
            >
              <View style={[styles.iconContainer, { backgroundColor: item.color + '15' }]}>
                <item.icon size={32} color={item.color} strokeWidth={2} />
              </View>
              <Text style={styles.cardLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity 
          style={styles.aboutButton}
          onPress={() => navigation.navigate('About')}
        >
          <LucideInfo size={20} color={COLORS.secondary} />
          <Text style={styles.aboutText}>Sobre o Aplicativo</Text>
        </TouchableOpacity>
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
    alignItems: 'center',
  },
  logoContainer: {
    width: 120,
    height: 120,
    marginBottom: 15,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.secondary, // Usando Azul como cor principal do título
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.darkGray,
    opacity: 0.8,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'column',
    gap: 15,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 6,
  },
  iconContainer: {
    padding: 12,
    borderRadius: 10,
    marginRight: 15,
  },
  cardLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.darkGray,
    flex: 1,
  },
  aboutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto',
    paddingVertical: 20,
    gap: 8,
  },
  aboutText: {
    fontSize: 14,
    color: COLORS.secondary,
    fontWeight: '500',
  },
});

export default HomeScreen;
