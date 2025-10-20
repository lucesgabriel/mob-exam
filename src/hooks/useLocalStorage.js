import { useState, useEffect } from 'react';

/**
 * Hook personalizado para sincronizar estado con localStorage
 * @param {string} key - Clave para localStorage
 * @param {*} initialValue - Valor inicial
 * @returns {Array} - [storedValue, setValue]
 */
export const useLocalStorage = (key, initialValue) => {
  // Estado para almacenar el valor
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // Obtener del localStorage
      const item = window.localStorage.getItem(key);
      // Parsear el JSON guardado o retornar initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error);
      return initialValue;
    }
  });

  // Función para actualizar el valor
  const setValue = (value) => {
    try {
      // Permitir que value sea una función como en useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      // Guardar estado
      setStoredValue(valueToStore);
      // Guardar en localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error saving ${key} to localStorage:`, error);
    }
  };

  return [storedValue, setValue];
};

/**
 * Hook para gestionar el historial de exámenes
 * @returns {Array} - [history, addToHistory, clearHistory]
 */
export const useExamHistory = () => {
  const [history, setHistory] = useLocalStorage('mob-exam-history', []);

  const addToHistory = (examResult) => {
    setHistory(prevHistory => [examResult, ...prevHistory]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const deleteFromHistory = (examId) => {
    setHistory(prevHistory => prevHistory.filter(exam => exam.id !== examId));
  };

  return [history, addToHistory, clearHistory, deleteFromHistory];
};
