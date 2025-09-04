<template>
  <div class="search-section">
    <h2 class="search-title">Поиск документа</h2>
    <div class="search-input-wrapper">
      <input
        type="text"
        v-model="localQuery"
        class="search-input"
        placeholder="Введите ID документа"
        @keyup.enter="handleSearch"
        @input="handleInput"
        :disabled="disabled"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, defineProps, defineEmits } from 'vue';

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['update:modelValue', 'search']);

const localQuery = ref(props.modelValue);

const handleInput = () => {
  emit('update:modelValue', localQuery.value);
};

const handleSearch = () => {
  if (localQuery.value.trim()) {
    emit('search', localQuery.value.trim());
  }
};
</script>

<style scoped>
.search-section {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
}

.search-title {
  font-family: 'Montserrat', sans-serif;
  font-size: 1.125rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 1rem 0;
}

.search-input-wrapper {
  position: relative;
}

.search-input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.875rem;
  color: #333;
  background: #f9f9f9;
  transition: all 0.2s ease;
}

.search-input:focus {
  outline: none;
  border-color: #007bff;
  background: white;
}

.search-input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.search-input::placeholder {
  color: #999;
}
</style>