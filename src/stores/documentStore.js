import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { fetchDocuments, downloadDocument } from '../api/documents';

export const useDocumentStore = defineStore('document', () => {
  // State
  const documents = ref([]);
  const selectedDocument = ref(null);
  const loading = ref(false);
  const error = ref(null);
  const searchQuery = ref('');

  // Actions
  const getDocuments = async (query) => {
    loading.value = true;
    error.value = null;
    searchQuery.value = query;
    
    try {
      const response = await fetchDocuments(query);
      documents.value = Array.isArray(response) ? response : [];
      
      // Сбрасываем выбранный документ при новом поиске
      if (selectedDocument.value) {
        selectedDocument.value = null;
      }
    } catch (err) {
      error.value = err.message || 'Ошибка запроса';
      documents.value = [];
    } finally {
      loading.value = false;
    }
  };

  const selectDocument = (document) => {
    selectedDocument.value = document;
  };

  const clearSelectedDocument = () => {
    selectedDocument.value = null;
  };

  const downloadSelectedDocument = () => {
    if (selectedDocument.value) {
      try {
        downloadDocument(selectedDocument.value);
      } catch (err) {
        error.value = err.message || 'Ошибка при скачивании документа';
      }
    }
  };

  const clearError = () => {
    error.value = null;
  };

  // Getters
  const hasResults = computed(() => documents.value.length > 0);
  const isDocumentSelected = computed(() => !!selectedDocument.value);
  const canDelete = computed(() => 
    selectedDocument.value && selectedDocument.value.image
  );

  return {
    // State
    documents,
    selectedDocument,
    loading,
    error,
    searchQuery,
    
    // Actions
    getDocuments,
    selectDocument,
    clearSelectedDocument,
    downloadSelectedDocument,
    clearError,
    
    // Getters
    hasResults,
    isDocumentSelected,
    canDelete
  };
});