import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Linking } from 'react-native';
import { useCameraPermissions } from 'expo-camera';
import { usePermissions as useMediaLibraryPermissions } from 'expo-media-library';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

// Recebe a função 'onPermissionsGranted' do App.js
export default function PermissionsScreen({ onPermissionsGranted }) {
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [mediaPermission, requestMediaPermission] = useMediaLibraryPermissions();

  // Função que pede ambas as permissões
  const handleRequestPermissions = async () => {
    await requestCameraPermission();
    await requestMediaPermission();
  };

  // Se o utilizador negou permanentemente (canAskAgain = false), temos de o mandar para as settings
  const isPermanentlyDenied = 
    (cameraPermission && !cameraPermission.granted && !cameraPermission.canAskAgain) ||
    (mediaPermission && !mediaPermission.granted && !mediaPermission.canAskAgain);

  // Verifica se já temos ambas as permissões
  if (cameraPermission?.granted && mediaPermission?.granted) {
    onPermissionsGranted();
    return null; // Não renderiza nada enquanto o App.js muda de ecrã
  }

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📸</Text>
      <Text style={styles.title}>Permissões Necessárias</Text>
      <Text style={styles.subtitle}>
        Para tirar e guardar fotos, a PhotoGridApp precisa de aceder à sua câmara e à sua galeria de fotos.
      </Text>

      {isPermanentlyDenied ? (
        <View style={styles.deniedContainer}>
          <Text style={styles.deniedText}>
            As permissões foram negadas. Por favor, ative-as nas configurações do seu telemóvel.
          </Text>
          <TouchableOpacity 
            style={styles.button} 
            onPress={() => Linking.openSettings()}
          >
            <Text style={styles.buttonText}>Abrir Configurações</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.button} onPress={handleRequestPermissions}>
          <Text style={styles.buttonText}>Conceder Permissões</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  icon: {
    fontSize: 64,
    marginBottom: SPACING.md,
  },
  title: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.textMuted,
    fontSize: 16,
    textAlign: 'center',
    marginBottom: SPACING.xl,
    lineHeight: 24,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: RADIUS.pill,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  deniedContainer: {
    width: '100%',
    alignItems: 'center',
  },
  deniedText: {
    color: COLORS.danger,
    textAlign: 'center',
    marginBottom: SPACING.md,
  }
});