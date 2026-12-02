// src/screens/CameraScreen.js
import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ActivityIndicator, Alert, StatusBar } from 'react-native';
import { CameraView } from 'expo-camera';
import Slider from '@react-native-community/slider';
import * as FileSystem from 'expo-file-system';
import { usePhotos } from '../context/PhotosContext';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

export default function CameraScreen({ navigation }) {
  const [facing, setFacing] = useState('back');
  const [zoom, setZoom] = useState(0);
  const [isTakingPhoto, setIsTakingPhoto] = useState(false);
  const cameraRef = useRef(null);
  const { addPhoto } = usePhotos();

  const toggleCameraFacing = () => {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  };

  const takePicture = async () => {
    if (cameraRef.current && !isTakingPhoto) {
      setIsTakingPhoto(true);
      try {
        const photo = await cameraRef.current.takePictureAsync();
        const filename = `photo_${Date.now()}.jpg`;
        const newPath = FileSystem.documentDirectory + filename;
        await FileSystem.copyAsync({ from: photo.uri, to: newPath });
        addPhoto(newPath);
        navigation.goBack();
      } catch (error) {
        console.error("Erro ao guardar foto:", error);
        Alert.alert("Erro", "Não foi possível guardar a foto.");
      } finally {
        setIsTakingPhoto(false);
      }
    }
  };

  const zoomText = (1 + zoom * 4).toFixed(1);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <CameraView style={styles.camera} facing={facing} zoom={zoom} ref={cameraRef}>
        <SafeAreaView style={styles.overlay}>
          
          {/* Barra Superior (Com margem para não colar no topo) */}
          <View style={styles.topBar}>
            <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
              <Text style={styles.iconText}>✕</Text>
            </TouchableOpacity>
            
            <View style={styles.zoomBadge}>
              <Text style={styles.zoomText}>{zoomText}x</Text>
            </View>

            <TouchableOpacity style={styles.iconButton} onPress={toggleCameraFacing}>
              <Text style={styles.iconText}>🔄</Text>
            </TouchableOpacity>
          </View>

          {/* Controlos Inferiores */}
          <View style={styles.bottomBar}>
            <View style={styles.sliderContainer}>
              <Text style={styles.sliderLabel}>1.0x</Text>
              <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={1}
                minimumTrackTintColor={COLORS.primary}
                maximumTrackTintColor={COLORS.textMuted}
                thumbTintColor={COLORS.text}
                onValueChange={setZoom}
              />
              <Text style={styles.sliderLabel}>5.0x</Text>
            </View>

            <View style={styles.captureContainer}>
              <TouchableOpacity 
                style={styles.captureButton} 
                onPress={takePicture}
                disabled={isTakingPhoto}
              >
                {isTakingPhoto ? (
                  <ActivityIndicator size="large" color={COLORS.primary} />
                ) : (
                  <View style={styles.captureInner} />
                )}
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  camera: { flex: 1 },
  overlay: { flex: 1, justifyContent: 'space-between' },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl, // Desce os botões para longe da barra de estado
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: { color: COLORS.text, fontSize: 22, fontWeight: 'bold' },
  zoomBadge: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.pill,
  },
  zoomText: { color: COLORS.text, fontWeight: 'bold', fontSize: 14 },
  bottomBar: {
    padding: SPACING.lg,
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingBottom: 50, // Sobe um pouco os controlos
  },
  sliderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.md,
  },
  sliderLabel: { color: COLORS.text, fontSize: 12, fontWeight: 'bold' },
  slider: { flex: 1, marginHorizontal: SPACING.md, height: 40 },
  captureContainer: { alignItems: 'center' },
  captureButton: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: COLORS.text,
  },
  captureInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.text,
  }
});