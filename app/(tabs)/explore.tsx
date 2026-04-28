import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  Text,
  Alert,
} from 'react-native';
import { useAppContext } from '../../store/AppContext';
import { CategoryList } from '../../components/CategoryList';
import { EditModal } from '../../components/EditModal';
import { Category, KnowledgePoint } from '../../types';

export default function ExploreScreen() {
  const {
    categories,
    knowledgePoints,
    selectedCategoryId,
    setSelectedCategoryId,
    addCategory,
    updateCategory,
    deleteCategory,
    addKnowledgePoint,
    updateKnowledgePoint,
    deleteKnowledgePoint,
    isLoaded,
  } = useAppContext();

  const [modalVisible, setModalVisible] = useState(false);
  const [modalMode, setModalMode] = useState<'category' | 'knowledge'>('category');
  const [editMode, setEditMode] = useState<'add' | 'edit'>('add');
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [editingKnowledgePoint, setEditingKnowledgePoint] = useState<KnowledgePoint | null>(null);

  const handleSelectCategory = (id: string) => {
    setSelectedCategoryId(id);
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setEditMode('edit');
    setModalMode('category');
    setModalVisible(true);
  };

  const handleDeleteCategory = (id: string) => {
    const category = categories.find(c => c.id === id);
    const count = knowledgePoints.filter(k => k.categoryId === id).length;
    Alert.alert(
      '删除分类',
      `确定删除"${category?.name}"吗？${count > 0 ? `该分类下有${count}道知识点也会被删除。` : ''}`,
      [
        { text: '取消', style: 'cancel' },
        { text: '删除', style: 'destructive', onPress: () => deleteCategory(id) },
      ]
    );
  };

  const handleAddCategory = () => {
    setEditingCategory(null);
    setEditMode('add');
    setModalMode('category');
    setModalVisible(true);
  };

  const handleAddKnowledgePoint = (categoryId: string) => {
    setEditingKnowledgePoint(null);
    setEditMode('add');
    setModalMode('knowledge');
    setModalVisible(true);
  };

  const handleEditKnowledgePoint = (kp: KnowledgePoint) => {
    setEditingKnowledgePoint(kp);
    setEditMode('edit');
    setModalMode('knowledge');
    setModalVisible(true);
  };

  const handleDeleteKnowledgePoint = (id: string) => {
    Alert.alert(
      '删除知识点',
      '确定删除这道题目吗？',
      [
        { text: '取消', style: 'cancel' },
        { text: '删除', style: 'destructive', onPress: () => deleteKnowledgePoint(id) },
      ]
    );
  };

  const handleSave = (data: { name?: string; question?: string; answer?: string }) => {
    if (modalMode === 'category' && data.name) {
      if (editMode === 'add') {
        addCategory(data.name);
      } else if (editingCategory) {
        updateCategory(editingCategory.id, data.name);
      }
    } else if (modalMode === 'knowledge' && data.question) {
      if (editMode === 'add' && selectedCategoryId) {
        addKnowledgePoint(data.question, data.answer || '', selectedCategoryId);
      } else if (editingKnowledgePoint) {
        updateKnowledgePoint(editingKnowledgePoint.id, data.question, data.answer || '');
      }
    }
    setModalVisible(false);
  };

  const handleCancel = () => {
    setModalVisible(false);
  };

  if (!isLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>加载中...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>知识目录</Text>
        <Text style={styles.headerSubtitle}>
          管理分类和知识点
        </Text>
      </View>

      <CategoryList
        categories={categories}
        knowledgePoints={knowledgePoints}
        selectedCategoryId={selectedCategoryId}
        onSelectCategory={handleSelectCategory}
        onEditCategory={handleEditCategory}
        onDeleteCategory={handleDeleteCategory}
        onAddCategory={handleAddCategory}
        onAddKnowledgePoint={handleAddKnowledgePoint}
        onEditKnowledgePoint={handleEditKnowledgePoint}
        onDeleteKnowledgePoint={handleDeleteKnowledgePoint}
      />

      <EditModal
        visible={modalVisible}
        mode={modalMode}
        editMode={editMode}
        category={editingCategory}
        knowledgePoint={editingKnowledgePoint}
        onSave={handleSave}
        onCancel={handleCancel}
      />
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
  header: {
    paddingHorizontal: 16,
    paddingTop: 32,
    paddingBottom: 8,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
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
