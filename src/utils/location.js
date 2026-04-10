import * as Location from 'expo-location';

/**
 * Solicita permissão e obtém a localização GPS do usuário
 * @returns {Promise<Object|null>} - Retorna as coordenadas {latitude, longitude} ou null se falhar
 */
export const getUserLocation = async () => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      console.error('Permissão de localização negada');
      return null;
    }

    const location = await Location.getCurrentPositionAsync({});
    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    };
  } catch (error) {
    console.error('Erro ao buscar localização:', error);
    return null;
  }
};
