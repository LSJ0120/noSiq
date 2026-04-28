import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Category, KnowledgePoint } from '../types';
import { initialCategories, initialKnowledgePoints } from '../constants/initialData';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AppContextType {
  categories: Category[];
  knowledgePoints: KnowledgePoint[];
  selectedCategoryId: string | null;
  isLoaded: boolean;
  addCategory: (name: string) => void;
  updateCategory: (id: string, name: string) => void;
  deleteCategory: (id: string) => void;
  addKnowledgePoint: (question: string, answer: string, categoryId: string) => void;
  updateKnowledgePoint: (id: string, question: string, answer: string) => void;
  deleteKnowledgePoint: (id: string) => void;
  setSelectedCategoryId: (id: string | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = '@nosiq_data';

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [knowledgePoints, setKnowledgePoints] = useState<KnowledgePoint[]>(initialKnowledgePoints);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from storage on mount
  React.useEffect(() => {
    const load = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          const data = JSON.parse(stored);
          if (data.categories) setCategories(data.categories);
          if (data.knowledgePoints) setKnowledgePoints(data.knowledgePoints);
        }
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setIsLoaded(true);
      }
    };
    load();
  }, []);

  // Save to storage whenever data changes
  const saveData = useCallback(async (cats: Category[], points: KnowledgePoint[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
        categories: cats,
        knowledgePoints: points,
      }));
    } catch (error) {
      console.error('Failed to save data:', error);
    }
  }, []);

  const addCategory = useCallback((name: string) => {
    const newCategory: Category = {
      id: `cat-${Date.now()}`,
      name,
      order: categories.length,
    };
    const updated = [...categories, newCategory];
    setCategories(updated);
    saveData(updated, knowledgePoints);
  }, [categories, knowledgePoints, saveData]);

  const updateCategory = useCallback((id: string, name: string) => {
    const updated = categories.map(c => c.id === id ? { ...c, name } : c);
    setCategories(updated);
    saveData(updated, knowledgePoints);
  }, [categories, knowledgePoints, saveData]);

  const deleteCategory = useCallback((id: string) => {
    const updated = categories.filter(c => c.id !== id);
    const updatedPoints = knowledgePoints.filter(k => k.categoryId !== id);
    setCategories(updated);
    setKnowledgePoints(updatedPoints);
    if (selectedCategoryId === id) setSelectedCategoryId(null);
    saveData(updated, updatedPoints);
  }, [categories, knowledgePoints, selectedCategoryId, saveData]);

  const addKnowledgePoint = useCallback((question: string, answer: string, categoryId: string) => {
    const newPoint: KnowledgePoint = {
      id: `kp-${Date.now()}`,
      question,
      answer,
      categoryId,
    };
    const updated = [...knowledgePoints, newPoint];
    setKnowledgePoints(updated);
    saveData(categories, updated);
  }, [categories, knowledgePoints, saveData]);

  const updateKnowledgePoint = useCallback((id: string, question: string, answer: string) => {
    const updated = knowledgePoints.map(k => k.id === id ? { ...k, question, answer } : k);
    setKnowledgePoints(updated);
    saveData(categories, updated);
  }, [categories, knowledgePoints, saveData]);

  const deleteKnowledgePoint = useCallback((id: string) => {
    const updated = knowledgePoints.filter(k => k.id !== id);
    setKnowledgePoints(updated);
    saveData(categories, updated);
  }, [categories, knowledgePoints, saveData]);

  return (
    <AppContext.Provider value={{
      categories,
      knowledgePoints,
      selectedCategoryId,
      isLoaded,
      addCategory,
      updateCategory,
      deleteCategory,
      addKnowledgePoint,
      updateKnowledgePoint,
      deleteKnowledgePoint,
      setSelectedCategoryId,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
