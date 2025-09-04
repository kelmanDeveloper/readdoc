import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

// Создаём экземпляр axios с базовой конфигурацией
const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

/**
 * Получает документы с API
 * @param {string} search - Параметр поискового запроса
 * @returns {Promise<Array>} Массив документов
 */
export const fetchDocuments = async (search = '') => {
  try {
    const response = await api.get('/user/docs', {
      params: search ? { search } : {}
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching documents:', error);
    
    
    if (error.response) {
      // Ошибка с ответом от сервера
      const status = error.response.status;
      const message = error.response.data?.message;
      
      switch (status) {
        case 400:
          throw new Error(message || 'Неверные параметры запроса');
        case 401:
          throw new Error('Необходима авторизация');
        case 403:
          throw new Error('Доступ запрещён');
        case 404:
          throw new Error('Документы не найдены');
        case 500:
          throw new Error('Ошибка сервера. Попробуйте позже');
        case 503:
          throw new Error('Сервис временно недоступен');
        default:
          throw new Error(message || `Ошибка сервера (${status})`);
      }
    } else if (error.request) {
      // Запрос был отправлен, но ответ не получен
      throw new Error('Нет связи с сервером. Проверьте подключение к интернету');
    } else {
      // Ошибка при настройке запроса
      throw new Error('Ошибка при отправке запроса');
    }
  }
};

/**
 * Скачивает документ как текстовый файл
 * @param {Object} doc - Объект документа с заголовком и содержимым
 */
export const downloadDocument = (doc) => {
  try {
    const content = doc.content || doc.description || 'Содержимое документа недоступно';
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${doc.title || 'document'}.txt`;
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error downloading document:', error);
    throw new Error('Ошибка при скачивании документа');
  }
};