import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  Dimensions,
  TouchableOpacity,
  Text,
} from 'react-native';
import { KnowledgePoint } from '../types';
import { KnowledgeCard } from './KnowledgeCard';

interface SwipeableCardsProps {
  knowledgePoints: KnowledgePoint[];
}

const { width } = Dimensions.get('window');

export function SwipeableCards({ knowledgePoints }: SwipeableCardsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleAnswers, setVisibleAnswers] = useState<Set<string>>(new Set());

  const toggleAnswer = useCallback((id: string) => {
    setVisibleAnswers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  }, []);

  const handleScroll = useCallback((event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / width);
    setCurrentIndex(index);
  }, []);

  const goToNext = useCallback(() => {
    if (currentIndex < knowledgePoints.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentIndex, knowledgePoints.length]);

  const goToPrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  }, [currentIndex]);

  if (knowledgePoints.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>该分类下暂无知识点</Text>
        <Text style={styles.emptySubText}>请在目录模式中添加</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={knowledgePoints}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <KnowledgeCard
              knowledgePoint={item}
              isAnswerVisible={visibleAnswers.has(item.id)}
              onToggleAnswer={() => toggleAnswer(item.id)}
            />
          </View>
        )}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
      />

      <View style={styles.navigation}>
        <TouchableOpacity
          style={[styles.navButton, currentIndex === 0 && styles.navButtonDisabled]}
          onPress={goToPrev}
          disabled={currentIndex === 0}
        >
          <Text style={styles.navButtonText}>{'<'}</Text>
        </TouchableOpacity>

        <Text style={styles.counter}>
          {currentIndex + 1} / {knowledgePoints.length}
        </Text>

        <TouchableOpacity
          style={[styles.navButton, currentIndex === knowledgePoints.length - 1 && styles.navButtonDisabled]}
          onPress={goToNext}
          disabled={currentIndex === knowledgePoints.length - 1}
        >
          <Text style={styles.navButtonText}>{'>'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cardWrapper: {
    width: width,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
  },
  emptySubText: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 24,
  },
  navButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navButtonDisabled: {
    backgroundColor: '#ccc',
  },
  navButtonText: {
    fontSize: 20,
    color: '#fff',
    fontWeight: '600',
  },
  counter: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
    minWidth: 60,
    textAlign: 'center',
  },
});
