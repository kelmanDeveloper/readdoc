import { ref, onMounted, onUnmounted } from 'vue';


//  Composable для обработки API запросов и состояний
//  Предоставляет состояния загрузки, обработку ошибок и управление запросами

export function useApi() {
  // state
  const loading = ref(false);
  const error = ref(null);
  const data = ref(null);
  
  const abortController = ref(null);
  
  // API запрос с автоуправлением состояния
  const execute = async (apiCall, options = {}) => {
    const { 
      showLoading = true, 
      throwOnError = false,
      signal = null 
    } = options;
    
    try {
      // Состояние загрузки
      if (showLoading) {
        loading.value = true;
      }
      
      // Сброс редыдущей ошибки
      error.value = null;
      
      // Создаём abort controller 
      if (!signal) {
        abortController.value = new AbortController();
      }
      
      // Выполняем API вызов
      const result = await apiCall(signal || abortController.value.signal);
      
      // Сохраняем результат
      data.value = result;
      
      return result;
    } catch (err) {
      // Обрабатываем отмену
      if (err.name === 'AbortError') {
        console.log('Request was aborted');
        return null;
      }
      
      // Сохраняем ошибку
      error.value = err.message || 'Произошла ошибка';
      
      // Перебрасываем ошибку если требуется
      if (throwOnError) {
        throw err;
      }
      
      return null;
    } finally {
      // Очищаем состояние загрузки
      if (showLoading) {
        loading.value = false;
      }
      
      // Очищаем abort controller
      abortController.value = null;
    }
  };
  
  // Отменяем текущий запрос
  const cancel = () => {
    if (abortController.value) {
      abortController.value.abort();
      abortController.value = null;
    }
  };
  
  // Очищаем ошибку
  const clearError = () => {
    error.value = null;
  };
  
  // Очищаем данные
  const clearData = () => {
    data.value = null;
  };
  
  // Сбрасываем все состояния
  const reset = () => {
    cancel();
    loading.value = false;
    error.value = null;
    data.value = null;
  };
  
  // Очистка при размонтировании
  onUnmounted(() => {
    cancel();
  });
  
  return {
    // state
    loading,
    error,
    data,
    
    // methods
    execute,
    cancel,
    clearError,
    clearData,
    reset
  };
}