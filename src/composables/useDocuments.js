import { ref, computed } from 'vue';
import { useDocumentStore } from '../stores/documentStore';


//   Composable для управления документами
//   Предоставляет реактивное состояние и методы для работы с документами
 
export function useDocuments() {
  const store = useDocumentStore();
  
  // Реактивные ссылки для локального состояния
  const searchQuery = ref('');
  const isSearching = ref(false);
  
  // Вычисляемые свойства
  const hasDocuments = computed(() => store.documents.length > 0);
  const hasSelectedDocument = computed(() => !!store.selectedDocument);
  const canDownload = computed(() => !!store.selectedDocument);
  const canDelete = computed(() => store.canDelete);
  
  // Функционал поиска
  const performSearch = async (query = searchQuery.value) => {
    if (!query.trim()) {
      store.clearError();
      return;
    }
    
    isSearching.value = true;
    searchQuery.value = query;
    
    try {
      await store.getDocuments(query);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      isSearching.value = false;
    }
  };
  
  // Выбор документа
  const selectDocument = (document) => {
    store.selectDocument(document);
  };
  
  const clearSelection = () => {
    store.clearSelectedDocument();
  };
  
  // Работа с документами
  const downloadDocument = () => {
    if (store.selectedDocument) {
      try {
        store.downloadSelectedDocument();
      } catch (error) {
        console.error('Download failed:', error);
      }
    }
  };
  
  const deleteDocument = (document) => {
    // Заглушка для функциона удаления
    console.warn('Апи не предусматривает удаление документов');
  };
  
  // Вспомогательные методы
  const clearError = () => {
    store.clearError();
  };
  
  const resetSearch = () => {
    searchQuery.value = '';
    store.documents = [];
    store.clearSelectedDocument();
    store.clearError();
  };
  
  return {
    // State
    searchQuery,
    isSearching,
    documents: computed(() => store.documents),
    selectedDocument: computed(() => store.selectedDocument),
    loading: computed(() => store.loading),
    error: computed(() => store.error),
    
    // Computed
    hasDocuments,
    hasSelectedDocument,
    canDownload,
    canDelete,
    
    // Methods
    performSearch,
    selectDocument,
    clearSelection,
    downloadDocument,
    deleteDocument,
    clearError,
    resetSearch
  };
}