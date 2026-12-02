// App.js
import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { COLORS, SPACING, RADIUS } from './src/constants/theme';
import PermissionsScreen from './src/screens/PermissionsScreen';

export default function App() {
  // Estado para saber se o utilizador já deu as permissões
  const [hasPermissions, setHasPermissions] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {!hasPermissions ? (
        <PermissionsScreen onPermissionsGranted={() => setHasPermissions(true)} />
      ) : (
        // Ecrã temporário de sucesso (na Etapa 5/7 isto será a navegação real)
        <View style={styles.successContainer}>
          <Text style={styles.successTitle}>Tudo Pronto! 🎉</Text>
          <Text style={styles.successText}>Permissões concedidas com sucesso.</Text>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => setHasPermissions(false)} // Apenas para testar o fluxo de novo
          >
            <Text style={styles.buttonText}>Repor Permissões (Teste)</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  successTitle: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  successText: {
    color: COLORS.textMuted,
    fontSize: 16,
    marginBottom: SPACING.xl,
  },
  button: {
    backgroundColor: COLORS.surface,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: RADIUS.pill,
  },
  buttonText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: 'bold',
  }
});