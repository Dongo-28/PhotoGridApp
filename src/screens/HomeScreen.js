// src/screens/HomeScreen.js
import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  Image, 
  Alert, 
  Dimensions,
  SafeAreaView,      
  ActivityIndicator  
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { usePhotos } from '../context/PhotosContext';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

const { width } = Dimensions.get('window');
const NUM_COLUMNS = 3;
const ITEM_SIZE = width / NUM_COLUMNS;

export default function HomeScreen({ navigation }) {
  const { photos, removePhoto, addPhoto, isLoading } = usePhotos();

  const handleRemovePhoto = (uri) => {
    Alert.alert("Remover Foto", "Queres apagar esta foto?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Apagar", style: "destructive", onPress: () => removePhoto(uri) }
    ]);
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'], 
        allowsMultipleSelection: true, 
        quality: 1, 
      });
      if (!result.canceled) {
        result.assets.forEach((asset) => addPhoto(asset.uri));
      }
    } catch (error) {
      Alert.alert("Erro", "Não foi possível importar a imagem.");
    }
  };

  const renderItem = ({ item }) => (
    <View style={{ width: ITEM_SIZE, height: ITEM_SIZE, padding: 3 }}>
      <Image source={{ uri: item }} style={styles.image} />
      <TouchableOpacity style={styles.deleteButton} onPress={() => handleRemovePhoto(item)}>
        <Text style={styles.deleteText}>✕</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Cabeçalho Moderno */}
      <View style={styles.header}>
        <Text style={styles.title}>Galeria</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{photos.length}</Text>
        </View>
      </View>

      {/* Conteúdo Central */}
      {isLoading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : photos.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={styles.emptyIcon}>📸</Text>
          <Text style={styles.emptyText}>A tua galeria está vazia</Text>
          <Text style={styles.emptySubtext}>Tira uma foto ou importa da galeria para começar.</Text>
        </View>
      ) : (
        <FlatList
          data={photos}
          keyExtractor={(item, index) => `${item}-${index}`}
          renderItem={renderItem}
          numColumns={NUM_COLUMNS}
          contentContainerStyle={styles.listContent}
        />
      )}

      {/* Barra Inferior de Ações (Estilo Menu) */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.actionButtonSecondary} onPress={pickImage}>
          <Text style={styles.actionButtonText}>🖼️ Galeria</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButtonPrimary}
          onPress={() => navigation.navigate('Camera')}
        >
          <Text style={styles.actionButtonText}>📷 Tirar Foto</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  title: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: '800',
  },
  badge: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  badgeText: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  listContent: {
    padding: 3,
    paddingBottom: 120, // Espaço para a barra inferior
  },
  image: {
    flex: 1,
    width: '100%',
    height: '100%',
    borderRadius: RADIUS.md,
  },
  deleteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.7)',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  deleteText: {
    color: COLORS.text,
    fontSize: 10,
    fontWeight: 'bold',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: SPACING.md,
    opacity: 0.8,
  },
  emptyText: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: SPACING.xs,
  },
  emptySubtext: {
    color: COLORS.textMuted,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: SPACING.lg,
    paddingBottom: 40, // Para iPhone com notch
    backgroundColor: COLORS.background, // Para não sobrepor as fotos
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 12,
  },
  actionButtonSecondary: {
    flex: 1,
    backgroundColor: COLORS.surface,
    paddingVertical: 16,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  actionButtonPrimary: {
    flex: 1,
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
  }
});