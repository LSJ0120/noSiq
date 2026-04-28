import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = '@nosiq_data';

export function useStorage<T>(initialValue: T, key: string) {
  const storageKey = `${STORAGE_KEY}_${key}`;
  const [value, setValue] = useState<T>(initialValue);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const stored = await AsyncStorage.getItem(storageKey);
        if (stored !== null) {
          setValue(JSON.parse(stored));
        }
      } catch (error) {
        console.error('Failed to load from storage:', error);
      } finally {
        setIsLoaded(true);
      }
    };
    load();
  }, [storageKey]);

  const update = useCallback(async (newValue: T | ((prev: T) => T)) => {
    const resolvedValue = typeof newValue === 'function'
      ? (newValue as (prev: T) => T)(value)
      : newValue;
    setValue(resolvedValue);
    try {
      await AsyncStorage.setItem(storageKey, JSON.stringify(resolvedValue));
    } catch (error) {
      console.error('Failed to save to storage:', error);
    }
  }, [storageKey, value]);

  return { value, update, isLoaded };
}
