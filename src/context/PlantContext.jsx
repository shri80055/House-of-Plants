import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockPlants } from '../data/mockData';

const PLANTS_DATA_VERSION = '3';

const PlantContext = createContext();

export const usePlants = () => useContext(PlantContext);

export const PlantProvider = ({ children }) => {
  const [plants, setPlants] = useState([]);

  useEffect(() => {
    const storedVersion = localStorage.getItem('hop_plants_version');
    const storedPlants = localStorage.getItem('hop_plants');
    if (storedPlants && storedVersion === PLANTS_DATA_VERSION) {
      setPlants(JSON.parse(storedPlants));
    } else {
      setPlants(mockPlants);
      localStorage.setItem('hop_plants', JSON.stringify(mockPlants));
      localStorage.setItem('hop_plants_version', PLANTS_DATA_VERSION);
    }
  }, []);

  const addPlant = (newPlant) => {
    const updatedPlants = [...plants, { ...newPlant, id: Date.now(), rating: 5.0, reviews: 0 }];
    setPlants(updatedPlants);
    localStorage.setItem('hop_plants', JSON.stringify(updatedPlants));
  };

  const updatePlant = (id, updatedPlant) => {
    const updatedPlants = plants.map(p => p.id === id ? { ...p, ...updatedPlant } : p);
    setPlants(updatedPlants);
    localStorage.setItem('hop_plants', JSON.stringify(updatedPlants));
  };

  const deletePlant = (id) => {
    const updatedPlants = plants.filter(p => p.id !== id);
    setPlants(updatedPlants);
    localStorage.setItem('hop_plants', JSON.stringify(updatedPlants));
  };

  return (
    <PlantContext.Provider value={{ plants, addPlant, updatePlant, deletePlant }}>
      {children}
    </PlantContext.Provider>
  );
};
