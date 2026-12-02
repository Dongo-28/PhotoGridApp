import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PhotosContext = createContext();
const STORAGE_KEY = '@photogrid_photos';

export function PhotosProvider({ children }) {
  const [photos, setPhotos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // 1. Carregar as fotos do armazenamento quando a app inicia
  useEffect(() => {
    const loadPhotos = async () => {
      try {
        const storedPhotos = await AsyncStorage.getItem(STORAGE_KEY);
        if (storedPhotos !== null) {
          setPhotos(JSON.parse(storedPhotos));
        }
      } catch (error) {
        console.error("Erro ao carregar as fotos:", error);
      } finally {
        setIsLoading(false); // Terminou o carregamento
      }
    };

    loadPhotos();
  }, []);

  // 2. Guardar as fotos no armazenamento sempre que a lista mudar
  useEffect(() => {

    if (!isLoading) {
      const savePhotos = async () => {
        try {
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(photos));
        } catch (error) {
          console.error("Erro ao guardar as fotos:", error);
        }
      };
      savePhotos();
    }
  }, [photos, isLoading]);

  const addPhoto = (uri) => {
    setPhotos((prevPhotos) => [uri, ...prevPhotos]);
  };

  const removePhoto = (uri) => {
    setPhotos((prevPhotos) => prevPhotos.filter((p) => p !== uri));
  };

  return (
    <PhotosContext.Provider value={{ photos, addPhoto, removePhoto, isLoading }}>
      {children}
    </PhotosContext.Provider>
  );
}

export function usePhotos() {
  return useContext(PhotosContext);
}