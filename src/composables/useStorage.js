import { ref, watch } from 'vue';


//   Composable для управления localStorage
 
export function useLocalStorage(key, defaultValue = null, options = {}) {
  const {
    serialize = JSON.stringify,
    deserialize = JSON.parse,
    syncAcrossTabs = true
  } = options;
  
  // Читаем начальное значение из localStorage
  const read = () => {
    try {
      const item = localStorage.getItem(key);
      if (item === null) return defaultValue;
      return deserialize(item);
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return defaultValue;
    }
  };
  
  // Записываем значение в localStorage
  const write = (value) => {
    try {
      if (value === null || value === undefined) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, serialize(value));
      }
    } catch (error) {
      console.warn(`Error writing localStorage key "${key}":`, error);
    }
  };
  
  // Создаём реактивную ref
  const storedValue = ref(read());
  
  // Отслеживаем изменения и сохраняем в localStorage
  watch(storedValue, (newValue) => {
    write(newValue);
  }, { deep: true });
  
  // Обрабатываем события storage 
  if (syncAcrossTabs) {
    const handleStorageChange = (e) => {
      if (e.key === key && e.newValue !== serialize(storedValue.value)) {
        try {
          storedValue.value = e.newValue ? deserialize(e.newValue) : defaultValue;
        } catch (error) {
          console.warn(`Error syncing localStorage key "${key}":`, error);
        }
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    // Очистка
    const cleanup = () => {
      window.removeEventListener('storage', handleStorageChange);
    };
    
    return [storedValue, cleanup];
  }
  
  return [storedValue];
}

//   Composable для управления пользовательскими настройками

export function useUserPreferences() {
  const defaultPreferences = {
    theme: 'light',
    language: 'ru',
    searchHistory: [],
    recentDocuments: [],
    viewMode: 'grid' // grid or list
  };
  
  const [preferences] = useLocalStorage('userPreferences', defaultPreferences);
  
  // Helper methods
  const updatePreference = (key, value) => {
    preferences.value = {
      ...preferences.value,
      [key]: value
    };
  };
  
  const addToSearchHistory = (query, maxItems = 10) => {
    const history = preferences.value.searchHistory || [];
    const filtered = history.filter(item => item !== query);
    filtered.unshift(query);
    
    if (filtered.length > maxItems) {
      filtered.splice(maxItems);
    }
    
    updatePreference('searchHistory', filtered);
  };
  
  const clearSearchHistory = () => {
    updatePreference('searchHistory', []);
  };
  
  const addToRecentDocuments = (document, maxItems = 5) => {
    const recent = preferences.value.recentDocuments || [];
    const filtered = recent.filter(item => item.id !== document.id);
    filtered.unshift(document);
    
    if (filtered.length > maxItems) {
      filtered.splice(maxItems);
    }
    
    updatePreference('recentDocuments', filtered);
  };
  
  const clearRecentDocuments = () => {
    updatePreference('recentDocuments', []);
  };
  
  const resetPreferences = () => {
    preferences.value = { ...defaultPreferences };
  };
  
  return {
    preferences,
    updatePreference,
    addToSearchHistory,
    clearSearchHistory,
    addToRecentDocuments,
    clearRecentDocuments,
    resetPreferences
  };
}