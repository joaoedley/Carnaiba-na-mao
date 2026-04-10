import * as Linking from 'expo-linking';
import { CONTACT_INFO } from './constants';
import { Alert } from 'react-native';

/**
 * Gera a mensagem formatada para o WhatsApp e abre o link direto.
 * @param {Object} data - Dados da denúncia
 */
export const sendWhatsAppReport = async ({ type, description, location }) => {
  const locationUrl = location 
    ? `https://maps.google.com/?q=${location.latitude},${location.longitude}`
    : 'Não fornecida';

  const message = `*Nova denúncia enviada pelo aplicativo Carnaíba na Mão*\n\n` +
    `*Tipo do problema:* ${type}\n` +
    `*Descrição:* ${description}\n\n` +
    `*Localização:*\n${locationUrl}\n\n` +
    `*Cidade:* ${CONTACT_INFO.city_name}`;

  const url = `https://wa.me/${CONTACT_INFO.whatsapp_number}?text=${encodeURIComponent(message)}`;

  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert("Erro", "Não foi possível abrir o WhatsApp. Verifique se o aplicativo está instalado.");
    }
  } catch (error) {
    console.error("Erro ao tentar abrir o WhatsApp:", error);
    Alert.alert("Erro", "Houve um problema ao tentar abrir o WhatsApp.");
  }
};
