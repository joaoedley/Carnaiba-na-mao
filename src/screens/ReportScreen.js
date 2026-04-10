import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  ScrollView, 
  Alert, 
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { LucideCamera, LucideMapPin, LucideSend, LucideImage } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { COLORS } from '../utils/constants';
import { getUserLocation } from '../utils/location';
import { sendWhatsAppReport } from '../utils/whatsapp';

const ReportScreen = ({ route, navigation }) => {
  const { category } = route.params;
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Busca a localização ao entrar na tela
    handleGetLocation();
  }, []);

  const handleGetLocation = async () => {
    setLoading(true);
    const coords = await getUserLocation();
    if (coords) {
      setLocation(coords);
    }
    setLoading(false);
  };

  const pickImage = async (useCamera = false) => {
    const { status } = useCamera 
      ? await ImagePicker.requestCameraPermissionsAsync() 
      : await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert('Permissão necessária', 'Precisamos de permissão para acessar sua câmera/galeria.');
      return;
    }

    const result = useCamera 
      ? await ImagePicker.launchCameraAsync({ quality: 0.7 })
      : await ImagePicker.launchImageLibraryAsync({ quality: 0.7 });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSend = async () => {
    if (!description.trim()) {
      Alert.alert('Campo vazio', 'Por favor, descreva o problema.');
      return;
    }

    if (!location) {
      Alert.alert('Localização não encontrada', 'Não conseguimos obter sua localização GPS.');
      return;
    }

    setLoading(true);
    await sendWhatsAppReport({
      type: category,
      description,
      location,
      imageUri: image, // Passando a imagem para o serviço de WhatsApp
    });
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1 }} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.categoryTitle}>{category}</Text>
          <Text style={styles.subtitle}>Relate o problema abaixo</Text>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Descrição do problema</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Ex: Buraco grande na Rua Principal, próximo ao mercado..."
            placeholderTextColor="#999"
            multiline
            numberOfLines={4}
            value={description}
            onChangeText={setDescription}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Foto do problema (Opcional)</Text>
          <View style={styles.photoActions}>
            <TouchableOpacity 
              style={[styles.photoButton, { borderColor: COLORS.secondary }]} 
              onPress={() => pickImage(true)}
              activeOpacity={0.7}
            >
              <LucideCamera size={24} color={COLORS.secondary} />
              <Text style={[styles.photoButtonText, { color: COLORS.secondary }]}>Tirar Foto</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.photoButton, { borderColor: COLORS.secondary }]} 
              onPress={() => pickImage(false)}
              activeOpacity={0.7}
            >
              <LucideImage size={24} color={COLORS.secondary} />
              <Text style={[styles.photoButtonText, { color: COLORS.secondary }]}>Galeria</Text>
            </TouchableOpacity>
          </View>
          
          {image && (
            <View style={styles.imagePreviewContainer}>
              <Image source={{ uri: image }} style={styles.imagePreview} />
              <TouchableOpacity 
                style={styles.removeImage} 
                onPress={() => setImage(null)}
              >
                <Text style={styles.removeImageText}>Remover</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={styles.locationContainer}>
          <View style={styles.locationHeader}>
            <LucideMapPin size={20} color={COLORS.secondary} />
            <Text style={styles.locationLabel}>Localização GPS</Text>
          </View>
          
          {location ? (
            <Text style={styles.locationText}>
              Latitude: {location.latitude.toFixed(6)} | Longitude: {location.longitude.toFixed(6)}
            </Text>
          ) : (
            <Text style={styles.locationTextError}>Buscando localização...</Text>
          )}
          
          <TouchableOpacity onPress={handleGetLocation}>
            <Text style={styles.refreshLocation}>Atualizar localização</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={[styles.sendButton, loading && styles.disabledButton]} 
          onPress={handleSend}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <>
              <LucideSend size={20} color="#FFF" />
              <Text style={styles.sendButtonText}>Enviar pelo WhatsApp</Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: COLORS.white,
    flexGrow: 1,
  },
  header: {
    marginBottom: 25,
  },
  categoryTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.accent,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.darkGray,
    opacity: 0.6,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.darkGray,
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1.5,
    borderColor: '#E8E8E8',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    color: COLORS.darkGray,
    textAlignVertical: 'top',
    minHeight: 120,
  },
  photoActions: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 10,
  },
  photoButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    gap: 8,
  },
  photoButtonText: {
    fontWeight: '600',
  },
  imagePreviewContainer: {
    marginTop: 10,
    position: 'relative',
    borderRadius: 10,
    overflow: 'hidden',
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: 10,
  },
  removeImage: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  removeImageText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  locationContainer: {
    backgroundColor: COLORS.gray,
    padding: 15,
    borderRadius: 10,
    marginBottom: 30,
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
    gap: 5,
  },
  locationLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.secondary,
  },
  locationText: {
    fontSize: 13,
    color: COLORS.darkGray,
    opacity: 0.8,
  },
  locationTextError: {
    fontSize: 13,
    color: COLORS.error,
    fontWeight: '500',
  },
  refreshLocation: {
    marginTop: 8,
    color: COLORS.secondary,
    fontSize: 13,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  sendButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 12,
    gap: 10,
    elevation: 4,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  sendButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },
  disabledButton: {
    backgroundColor: '#CCC',
    shadowOpacity: 0,
    elevation: 0,
  },
});

export default ReportScreen;
