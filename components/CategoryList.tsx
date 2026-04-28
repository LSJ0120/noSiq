import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Category, KnowledgePoint } from '../types';

interface CategoryListProps {
  categories: Category[];
  knowledgePoints: KnowledgePoint[];
  selectedCategoryId: string | null;
  onSelectCategory: (id: string) => void;
  onEditCategory: (category: Category) => void;
  onDeleteCategory: (id: string) => void;
  onAddCategory: () => void;
  onAddKnowledgePoint: (categoryId: string) => void;
  onEditKnowledgePoint: (kp: KnowledgePoint) => void;
  onDeleteKnowledgePoint: (id: string) => void;
}

export function CategoryList({
  categories,
  knowledgePoints,
  selectedCategoryId,
  onSelectCategory,
  onEditCategory,
  onDeleteCategory,
  onAddCategory,
  onAddKnowledgePoint,
  onEditKnowledgePoint,
  onDeleteKnowledgePoint,
}: CategoryListProps) {
  const getCount = (categoryId: string) => {
    return knowledgePoints.filter(k => k.categoryId === categoryId).length;
  };

  const selectedCategory = categories.find(c => c.id === selectedCategoryId);
  const selectedPoints = selectedCategoryId
    ? knowledgePoints.filter(k => k.categoryId === selectedCategoryId)
    : [];

  return (
    <View style={styles.container}>
      {/* Category Tabs */}
      <View style={styles.categoryTabs}>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.categoryTab,
                selectedCategoryId === item.id && styles.categoryTabActive,
              ]}
              onPress={() => onSelectCategory(item.id)}
            >
              <Text
                style={[
                  styles.categoryTabText,
                  selectedCategoryId === item.id && styles.categoryTabTextActive,
                ]}
              >
                {item.name}
              </Text>
              <Text style={styles.categoryCount}>{getCount(item.id)}</Text>
            </TouchableOpacity>
          )}
          ListFooterComponent={
            <TouchableOpacity style={styles.addCategoryBtn} onPress={onAddCategory}>
              <Text style={styles.addCategoryBtnText}>+</Text>
            </TouchableOpacity>
          }
        />
      </View>

      {/* Knowledge Points List */}
      {selectedCategoryId ? (
        <View style={styles.knowledgeList}>
          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>{selectedCategory?.name} 知识点</Text>
            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => onAddKnowledgePoint(selectedCategoryId)}
            >
              <Text style={styles.addBtnText}>+ 添加</Text>
            </TouchableOpacity>
          </View>

          {selectedPoints.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>暂无知识点</Text>
            </View>
          ) : (
            <FlatList
              data={selectedPoints}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.knowledgeItem}>
                  <TouchableOpacity
                    style={styles.knowledgeContent}
                    onPress={() => onEditKnowledgePoint(item)}
                  >
                    <Text style={styles.knowledgeQuestion}>{item.question}</Text>
                  </TouchableOpacity>
                  <View style={styles.itemActions}>
                    <TouchableOpacity
                      style={styles.editBtn}
                      onPress={() => onEditKnowledgePoint(item)}
                    >
                      <Text style={styles.editBtnText}>编辑</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.deleteBtn}
                      onPress={() => onDeleteKnowledgePoint(item.id)}
                    >
                      <Text style={styles.deleteBtnText}>删除</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            />
          )}

          {/* Category Actions */}
          <View style={styles.categoryActions}>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => selectedCategory && onEditCategory(selectedCategory)}
            >
              <Text style={styles.actionBtnText}>编辑分类</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, styles.deleteActionBtn]}
              onPress={() => onDeleteCategory(selectedCategoryId)}
            >
              <Text style={[styles.actionBtnText, styles.deleteActionBtnText]}>删除分类</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>选择一个分类</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  categoryTabs: {
    backgroundColor: '#f8f8f8',
    paddingHorizontal: 8,
    paddingTop: 24,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderRadius: 20,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryTabActive: {
    backgroundColor: '#007AFF',
  },
  categoryTabText: {
    fontSize: 14,
    color: '#333',
  },
  categoryTabTextActive: {
    color: '#fff',
  },
  categoryCount: {
    fontSize: 12,
    color: '#999',
  },
  addCategoryBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#e8e8e8',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  addCategoryBtnText: {
    fontSize: 20,
    color: '#666',
  },
  knowledgeList: {
    flex: 1,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  addBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#007AFF',
    borderRadius: 6,
  },
  addBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
  knowledgeItem: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  knowledgeContent: {
    padding: 16,
  },
  knowledgeQuestion: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  itemActions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  editBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: '#f0f0f0',
  },
  editBtnText: {
    fontSize: 14,
    color: '#007AFF',
  },
  deleteBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  deleteBtnText: {
    fontSize: 14,
    color: '#FF3B30',
  },
  categoryActions: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  actionBtnText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  deleteActionBtn: {
    backgroundColor: '#FFE5E5',
  },
  deleteActionBtnText: {
    color: '#FF3B30',
  },
});
