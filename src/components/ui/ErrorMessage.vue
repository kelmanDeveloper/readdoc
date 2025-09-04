<template>
  <div class="error-message" v-if="error" :class="errorType">
    <div class="error-content">
      <svg class="error-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
        <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" stroke-width="2"/>
        <line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" stroke-width="2"/>
      </svg>
      <div class="error-details">
        <span class="error-text">{{ error }}</span>
        <p v-if="suggestion" class="error-suggestion">{{ suggestion }}</p>
      </div>
    </div>
    <div class="error-actions">
      <button 
        v-if="showRetry" 
        class="error-retry" 
        @click="handleRetry"
        title="Повторить запрос"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 4v6h6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <button v-if="dismissible" class="error-dismiss" @click="handleDismiss" title="Закрыть">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" stroke-width="2"/>
          <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" stroke-width="2"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, computed, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  error: {
    type: String,
    default: null
  },
  dismissible: {
    type: Boolean,
    default: true
  },
  autoClose: {
    type: [Boolean, Number],
    default: false 
  }
});

const emit = defineEmits(['dismiss', 'retry']);

// Показывать ли кнопку "Повторить"
const showRetry = computed(() => {
  return ['network-error', 'server-error'].includes(errorType.value);
});

// Определяем тип ошибки на основе текста
const errorType = computed(() => {
  if (!props.error) return 'error';
  
  const errorText = props.error.toLowerCase();
  
  if (errorText.includes('нет связи') || errorText.includes('подключение')) {
    return 'network-error';
  }
  if (errorText.includes('авторизация') || errorText.includes('доступ запрещён')) {
    return 'auth-error';
  }
  if (errorText.includes('неверные параметры')) {
    return 'validation-error';
  }
  
  return 'server-error';
});

// Подсказки для пользователя
const suggestion = computed(() => {
  switch (errorType.value) {
    case 'network-error':
      return 'Проверьте соединение с интернетом и попробуйте снова';
    case 'auth-error':
      return 'Обратитесь к администратору для получения доступа';
    case 'validation-error':
      return 'Проверьте правильность введённых данных';
    case 'server-error':
      return 'Попробуйте обновить страницу или повторите запрос позже';
    default:
      return null;
  }
});

// Автозакрытие
let autoCloseTimer = null;

const handleDismiss = () => {
  if (autoCloseTimer) {
    clearTimeout(autoCloseTimer);
  }
  emit('dismiss');
};

const handleRetry = () => {
  emit('retry');
};

onMounted(() => {
  if (props.autoClose) {
    const delay = typeof props.autoClose === 'number' ? props.autoClose : 5000;
    autoCloseTimer = setTimeout(() => {
      handleDismiss();
    }, delay);
  }
});

onUnmounted(() => {
  if (autoCloseTimer) {
    clearTimeout(autoCloseTimer);
  }
});
</script>

<style scoped>
.error-message {
  padding: 0.75rem 1rem;
  border-radius: 6px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 1rem;
  border: 1px solid;
  transition: opacity 0.3s ease;
}

.error-message {
  background: #f8d7da;
  border-color: #f5c6cb;
  color: #721c24;
}

.error-message.network-error {
  background: #fff3cd;
  border-color: #ffeaa7;
  color: #856404;
}

.error-message.auth-error {
  background: #d1ecf1;
  border-color: #bee5eb;
  color: #0c5460;
}

.error-message.validation-error {
  background: #e2e3e5;
  border-color: #d6d8db;
  color: #383d41;
}

.error-message.server-error {
  background: #f8d7da;
  border-color: #f5c6cb;
  color: #721c24;
}

.error-content {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  flex: 1;
}

.error-icon {
  flex-shrink: 0;
  margin-top: 0.125rem;
}

.error-details {
  flex: 1;
}

.error-text {
  font-family: 'Montserrat', sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.4;
  display: block;
}

.error-suggestion {
  font-family: 'Montserrat', sans-serif;
  font-size: 0.75rem;
  line-height: 1.3;
  margin: 0.25rem 0 0 0;
  opacity: 0.8;
  font-style: italic;
}

.error-actions {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  flex-shrink: 0;
  margin-left: 0.5rem;
}

.error-retry,
.error-dismiss {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease;
  color: inherit;
}

.error-retry:hover,
.error-dismiss:hover {
  background: rgba(0, 0, 0, 0.1);
}

.error-retry {
  margin-right: 0.25rem;
}

.error-message {
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>