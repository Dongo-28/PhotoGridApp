// src/screens/PermissionsScreen.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Linking, SafeAreaView } from 'react-native';
import { useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

export default function PermissionsScreen({ onPermissionsGranted }) {
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [mediaPermission, requestMediaPermission] = ImagePicker.useMediaLibraryPermissions();

  const handleRequestPermissions = async () => {
    await requestCameraPermission();
    await requestMediaPermission();
  };

  const isPermanentlyDenied = 
    (cameraPermission && !cameraPermission.granted && !cameraPermission.canAskAgain) ||
    (mediaPermission && !mediaPermission.granted && !mediaPermission.canAskAgain);

  if (cameraPermission?.granted && mediaPermission?.granted) {
    onPermissionsGranted();
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.icon}>📸</Text>
        <Text style={styles.title}>Bem-vindo à Galeria</Text>
        <Text style={styles.subtitle}>
          Para poderes tirar e guardar as tuas fotos, precisamos de acesso à câmara e à galeria do teu telemóvel.
        </Text>

        {isPermanentlyDenied ? (
          <View style={styles.deniedContainer}>
            <Text style={styles.deniedText}>
              Acesso negado. Por favor, ativa as permissões nas configurações do teu telemóvel.
            </Text>
            <TouchableOpacity style={styles.button} onPress={() => Linking.openSettings()}>
              <Text style={styles.buttonText}>Abrir Configurações</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.button} onPress={handleRequestPermissions}>
            <Text style={styles.buttonText}>Continuar</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  icon: {
    fontSize: 72,
    marginBottom: SPACING.lg,
  },
  title: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: SPACING.md,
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
    paddingVertical: 16,
    paddingHorizontal: SPACING.xl,
    borderRadius: RADIUS.lg,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.text,
    fontSize: 18,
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
    fontSize: 15,
  },
});