import { ref, computed, watch } from 'vue';
import { useLocalStorage } from './useStorage';


//   Composable для функциональности поиска
//   Предоставляет отложенный поиск, историю поиска и валидацию
 
export function useSearch(options = {}) {
  const {
    debounceMs = 300,
    minLength = 1,
    maxHistory = 10,
    validateQuery = null
  } = options;

  // State
  const query = ref('');
  const isValid = ref(true);
  const validationError = ref('');
  
  // Используем localStorage для истории поиска
  const [searchHistory] = useLocalStorage('searchHistory', []);
  
  // Debounced search
  let debounceTimer = null;
  const debouncedQuery = ref('');
  
  // Computed
  const trimmedQuery = computed(() => query.value.trim());
  const hasQuery = computed(() => trimmedQuery.value.length >= minLength);
  const canSearch = computed(() => hasQuery.value && isValid.value);
  
  // Валидация
  const validate = (searchQuery) => {
    if (validateQuery && typeof validateQuery === 'function') {
      const result = validateQuery(searchQuery);
      if (typeof result === 'string') {
        isValid.value = false;
        validationError.value = result;
        return false;
      }
    }
    
    if (searchQuery.length > 0 && searchQuery.length < minLength) {
      isValid.value = false;
      validationError.value = `Минимум ${minLength} символов`;
      return false;
    }
    
    isValid.value = true;
    validationError.value = '';
    return true;
  };
  
  // Отслеживаем запрос для валидации и отложенного поиска
  watch(query, (newQuery) => {
    validate(newQuery);
    
    // Очищаем существующий таймер
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }
    
    // Устанавливаем новый таймер для отложенного поиска
    debounceTimer = setTimeout(() => {
      debouncedQuery.value = newQuery;
    }, debounceMs);
  });
  
  // Search history management
  const addToHistory = (searchQuery) => {
    if (!searchQuery.trim()) return;
    
    const history = searchHistory.value.filter(item => item !== searchQuery);
    history.unshift(searchQuery);
    
    if (history.length > maxHistory) {
      history.splice(maxHistory);
    }
    
    searchHistory.value = history;
  };
  
  const clearHistory = () => {
    searchHistory.value = [];
  };
  
  const removeFromHistory = (searchQuery) => {
    const index = searchHistory.value.indexOf(searchQuery);
    if (index > -1) {
      searchHistory.value.splice(index, 1);
    }
  };
  
  // Методы поиска
  const setQuery = (newQuery) => {
    query.value = newQuery;
  };
  
  const clearQuery = () => {
    query.value = '';
    debouncedQuery.value = '';
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }
  };
  
  const executeSearch = (searchQuery = trimmedQuery.value) => {
    if (validate(searchQuery) && searchQuery) {
      addToHistory(searchQuery);
      return searchQuery;
    }
    return null;
  };
  
  return {
    // State
    query,
    debouncedQuery,
    isValid,
    validationError,
    searchHistory,
    
    // Computed
    trimmedQuery,
    hasQuery,
    canSearch,
    
    // Methods
    setQuery,
    clearQuery,
    validate,
    executeSearch,
    addToHistory,
    clearHistory,
    removeFromHistory
  };
}