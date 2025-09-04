<template>
  <div class="dashboard">
    <div class="dashboard-container" :class="{ 'mobile-layout': isMobile }">
      <!-- Левая панель -->
      <div class="left-panel" v-show="!isMobile || !selectedDocument">
        <!-- Поисковый ввод -->
        <SearchInput
          v-model="searchQuery"
          :disabled="loading"
          @search="handleSearch"
        />

        <!-- Отображение ошибок -->
        <ErrorMessage
          :error="error"
          @dismiss="clearError"
          @retry="handleRetrySearch"
        />

        <!-- Состояние загрузки -->
        <Loader :visible="loading" />

        <!-- Список документов -->
        <DocumentList
          :documents="documents"
          :loading="loading"
          :error="error"
          :selected-document="selectedDocument"
          @select-document="handleDocumentSelect"
        />
      </div>

      <!-- Правая панель - Предпросмотр документа -->
      <div class="right-panel" v-show="!isMobile || selectedDocument">
        <!-- Кнопка "Назад" на мобилках -->
        <button 
          v-if="isMobile && selectedDocument" 
          @click="clearSelection" 
          class="mobile-back-btn"
        >
          ← Назад к списку
        </button>
        
        <DocumentPreview
          :document="selectedDocument"
          @download="handleDownload"
          @delete="handleDelete"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useDocuments } from '../composables/useDocuments';
import { useSearch } from '../composables/useSearch';
import { useResponsive } from '../composables/useResponsive';
import SearchInput from '../components/ui/SearchInput.vue';
import ErrorMessage from '../components/ui/ErrorMessage.vue';
import Loader from '../components/ui/Loader.vue';
import DocumentList from '../components/ui/DocumentList.vue';
import DocumentPreview from '../components/ui/DocumentPreview.vue';

// Composables
const {
  documents,
  selectedDocument,
  loading,
  error,
  hasDocuments,
  canDownload,
  canDelete,
  performSearch,
  selectDocument,
  downloadDocument,
  deleteDocument,
  clearError
} = useDocuments();

const {
  query: searchQuery,
  executeSearch,
  clearQuery
} = useSearch({
  debounceMs: 300,
  minLength: 1
});

const { isMobile } = useResponsive();

const handleSearch = (query) => {
  const validQuery = executeSearch(query);
  if (validQuery) {
    performSearch(validQuery);
  }
};

const handleDownload = () => {
  downloadDocument();
};

const handleDelete = (document) => {
  deleteDocument(document);
};

const handleDocumentSelect = (document) => {
  selectDocument(document);
  
  // На мобилке автоматически переключаемся к превью
  if (isMobile.value) {
    // Можно добавить scroll к превью или другую логику
    console.log('Mobile: switching to preview mode');
  }
};

const clearSelection = () => {
  selectDocument(null);
};

const handleRetrySearch = () => {
  if (searchQuery.value) {
    performSearch(searchQuery.value);
  }
};


</script>

<style scoped>
.dashboard {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 2rem 0;
}

.dashboard-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  min-height: calc(100vh - 4rem);
}

.left-panel {
  display: flex;
  flex-direction: column;
}

.right-panel {
  display: flex;
  flex-direction: column;
}

.mobile-back-btn {
  font-family: 'Montserrat', sans-serif;
  background: #f8f9fa;
  border: 1px solid #dee2e6;
  color: #495057;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 1rem;
  transition: all 0.2s ease;
  font-size: 0.875rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.mobile-back-btn:hover {
  background: #e9ecef;
  border-color: #adb5bd;
}

.mobile-back-btn:active {
  transform: translateY(1px);
}

/* Адаптивн */
@media (max-width: 768px) {
  .dashboard-container {
    grid-template-columns: 1fr;
    gap: 1rem;
    padding: 0 1rem;
  }
  
  .dashboard {
    padding: 1rem 0;
  }
}

@media (max-width: 480px) {
  .dashboard-container {
    padding: 0 0.5rem;
  }
}
</style>