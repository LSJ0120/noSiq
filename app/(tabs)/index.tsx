import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { useAppContext } from '../../store/AppContext';
import { SwipeableCards } from '../../components/SwipeableCards';

export default function QuizScreen() {
  const {
    categories,
    knowledgePoints,
    selectedCategoryId,
    setSelectedCategoryId,
    isLoaded,
  } = useAppContext();

  const [localSelectedCategoryId, setLocalSelectedCategoryId] = useState<string | null>(null);

  const activeCategoryId = localSelectedCategoryId || selectedCategoryId || categories[0]?.id;

  const filteredPoints = useMemo(() => {
    return knowledgePoints.filter(k => k.categoryId === activeCategoryId);
  }, [knowledgePoints, activeCategoryId]);

  const activeCategory = categories.find(c => c.id === activeCategoryId);

  if (!isLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>加载中...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Category Selector */}
      <View style={styles.categorySelector}>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.categoryChip,
                activeCategoryId === item.id && styles.categoryChipActive,
              ]}
              onPress={() => {
                setLocalSelectedCategoryId(item.id);
                setSelectedCategoryId(item.id);
              }}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  activeCategoryId === item.id && styles.categoryChipTextActive,
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Current Category Title */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{activeCategory?.name || '刷题模式'}</Text>
        <Text style={styles.headerSubtitle}>
          {filteredPoints.length} 道题目
        </Text>
      </View>

      {/* Swipeable Cards */}
      <SwipeableCards knowledgePoints={filteredPoints} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f7',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f7',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  categorySelector: {
    backgroundColor: '#fff',
    paddingTop: 32,
    paddingBottom: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
  },
  categoryChipActive: {
    backgroundColor: '#007AFF',
  },
  categoryChipText: {
    fontSize: 14,
    color: '#333',
  },
  categoryChipTextActive: {
    color: '#fff',
    fontWeight: '500',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
});
