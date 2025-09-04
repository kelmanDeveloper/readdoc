<template>
  <div class="document-list-section">
    <h2 class="section-title">Результаты</h2>
    
    <div class="document-list-content">
      <div v-if="!loading && !hasResults && !error" class="empty-state">
        <p class="empty-text">Ничего не найдено</p>
      </div>

      <div v-if="hasResults" class="document-list">
        <DocumentCard
          v-for="document in documents"
          :key="document.id"
          :document="document"
          :is-selected="selectedDocument?.id === document.id"
          @select="handleDocumentSelect"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue';
import DocumentCard from './DocumentCard.vue';

const props = defineProps({
  documents: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  },
  error: {
    type: String,
    default: null
  },
  selectedDocument: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['select-document']);

const hasResults = computed(() => props.documents.length > 0);

const handleDocumentSelect = (document) => {
  emit('select-document', document);
};
</script>

<style scoped>
.document-list-section {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
}

.section-title {
  font-family: 'Montserrat', sans-serif;
  font-size: 1.125rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 1rem 0;
}

.document-list-content {
  min-height: 200px;
}

.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
}

.empty-text {
  font-family: 'Montserrat', sans-serif;
  font-size: 0.875rem;
  color: #999;
  margin: 0;
}

.document-list {
  display: flex;
  flex-direction: column;
}
</style>