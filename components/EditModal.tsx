import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Category, KnowledgePoint } from '../types';

interface EditModalProps {
  visible: boolean;
  mode: 'category' | 'knowledge';
  editMode: 'add' | 'edit';
  category?: Category | null;
  knowledgePoint?: KnowledgePoint | null;
  onSave: (data: { name?: string; question?: string; answer?: string }) => void;
  onCancel: () => void;
}

export function EditModal({
  visible,
  mode,
  editMode,
  category,
  knowledgePoint,
  onSave,
  onCancel,
}: EditModalProps) {
  const [name, setName] = useState(category?.name || '');
  const [question, setQuestion] = useState(knowledgePoint?.question || '');
  const [answer, setAnswer] = useState(knowledgePoint?.answer || '');

  React.useEffect(() => {
    if (mode === 'category') {
      setName(category?.name || '');
    } else {
      setQuestion(knowledgePoint?.question || '');
      setAnswer(knowledgePoint?.answer || '');
    }
  }, [category, knowledgePoint, mode]);

  const handleSave = () => {
    if (mode === 'category') {
      if (!name.trim()) return;
      onSave({ name: name.trim() });
    } else {
      if (!question.trim()) return;
      onSave({ question: question.trim(), answer: answer.trim() });
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onCancel}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <View style={styles.container}>
          <Text style={styles.title}>
            {editMode === 'add' ? '添加' : '编辑'}
            {mode === 'category' ? '分类' : '知识点'}
          </Text>

          {mode === 'category' ? (
            <TextInput
              style={styles.input}
              placeholder="分类名称"
              placeholderTextColor="#999"
              value={name}
              onChangeText={setName}
              autoFocus
            />
          ) : (
            <>
              <TextInput
                style={styles.input}
                placeholder="题目"
                placeholderTextColor="#999"
                value={question}
                onChangeText={setQuestion}
                autoFocus
              />
              <TextInput
                style={[styles.input, styles.textarea]}
                placeholder="答案"
                placeholderTextColor="#999"
                value={answer}
                onChangeText={setAnswer}
                multiline
                textAlignVertical="top"
              />
            </>
          )}

          <View style={styles.actions}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
              <Text style={styles.cancelBtnText}>取消</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>保存</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
    color: '#333',
  },
  textarea: {
    height: 120,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  cancelBtnText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  saveBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: '#007AFF',
    alignItems: 'center',
  },
  saveBtnText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
});
