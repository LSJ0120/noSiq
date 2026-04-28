import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { KnowledgePoint } from '../types';

interface KnowledgeCardProps {
  knowledgePoint: KnowledgePoint;
  isAnswerVisible: boolean;
  onToggleAnswer: () => void;
}

const { width } = Dimensions.get('window');

export function KnowledgeCard({ knowledgePoint, isAnswerVisible, onToggleAnswer }: KnowledgeCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onToggleAnswer}
      activeOpacity={0.9}
    >
      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>{knowledgePoint.question}</Text>
        <Text style={styles.tapHint}>
          {isAnswerVisible ? '点击隐藏答案' : '点击显示答案'}
        </Text>
      </View>

      {isAnswerVisible && (
        <ScrollView
          style={styles.answerContainer}
          showsVerticalScrollIndicator={true}
        >
          <Text style={styles.answerText}>{knowledgePoint.answer}</Text>
        </ScrollView>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: width - 32,
    minHeight: 200,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  questionContainer: {
    flex: 1,
  },
  questionText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    lineHeight: 28,
  },
  tapHint: {
    fontSize: 12,
    color: '#999',
    marginTop: 16,
    textAlign: 'center',
  },
  answerContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    maxHeight: 400,
  },
  answerText: {
    fontSize: 15,
    color: '#555',
    lineHeight: 24,
  },
});
