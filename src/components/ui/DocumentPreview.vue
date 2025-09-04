<template>
  <div class="document-preview" v-if="document">
    <div class="preview-header">
      <h2 class="document-title">{{ document.title || document.name || 'Без названия' }}</h2>
      <div class="preview-actions">
        <AppButton 
          variant="primary" 
          @click="handleDownload"
        >
          Скачать
        </AppButton>
        <AppButton 
          variant="secondary" 
          :disabled="!canDelete"
          @click="handleDelete"
        >
          Удалить
        </AppButton>
      </div>
    </div>

    <div class="preview-content">
      <div class="document-image" v-if="document.image">
        <img :src="document.image" :alt="document.title" />
      </div>
      
      <div class="document-description">
        <h3 class="description-title">Описание:</h3>
        <p class="description-text">
          {{ document.description || document.content || 'Описание недоступно' }}
        </p>
      </div>
    </div>
  </div>
  
  <div class="no-selection" v-else>
    <div class="no-selection-content">
      <svg class="no-selection-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" stroke-width="2"/>
        <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" stroke-width="2"/>
        <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" stroke-width="2"/>
        <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" stroke-width="2"/>
      </svg>
      <p class="no-selection-text">Выберите документ, чтобы посмотреть его содержимое</p>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue';
import AppButton from './AppButton.vue';

const props = defineProps({
  document: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['download', 'delete']);

const canDelete = computed(() => {
  return props.document && props.document.image;
});

const handleDownload = () => {
  if (props.document) {
    emit('download', props.document);
  }
};

const handleDelete = () => {
  if (props.document && canDelete.value) {
    emit('delete', props.document);
  }
};
</script>

<style scoped>
.document-preview {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  height: fit-content;
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
  gap: 1rem;
}

.document-title {
  font-family: 'Montserrat', sans-serif;
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
  margin: 0;
  flex: 1;
  line-height: 1.4;
}

.preview-actions {
  display: flex;
  gap: 0.75rem;
  flex-shrink: 0;
}

.preview-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.document-image {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
}

.document-image img {
  max-width: 100%;
  max-height: 300px;
  border-radius: 6px;
  object-fit: contain;
}

.document-description {
  /* Description styling */
}

.description-title {
  font-family: 'Montserrat', sans-serif;
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 0.75rem 0;
}

.description-text {
  font-family: 'Montserrat', sans-serif;
  font-size: 0.875rem;
  line-height: 1.6;
  color: #666;
  margin: 0;
}

.no-selection {
  background: white;
  border-radius: 8px;
  padding: 3rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
}

.no-selection-content {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.no-selection-icon {
  color: #ccc;
}

.no-selection-text {
  font-family: 'Montserrat', sans-serif;
  font-size: 0.875rem;
  color: #999;
  margin: 0;
  max-width: 300px;
}
</style>