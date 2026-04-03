// tests/helpers/dataGenerator.js
const crypto = require('crypto');

// Генерация UUID v4
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (crypto.randomBytes(1)[0] & 0xf) >> 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// Генерация уникального sellerId в диапазоне 111111-999999
function generateSellerId() {
  return Math.floor(Math.random() * (999999 - 111111 + 1)) + 111111;
}

// Генерация уникального имени
function generateItemName() {
  const randomStr = crypto.randomBytes(6).toString('hex');
  return `Test Item ${randomStr}`;
}

// Генерация цены
function generatePrice(min = 1, max = 1000000) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Генерация статистики (обязательное поле!)
function generateStatistics() {
  return {
    likes: Math.floor(Math.random() * 1000),
    viewCount: Math.floor(Math.random() * 10000),
    contacts: Math.floor(Math.random() * 100),
  };
}

// Валидация ISO 8601 даты (более гибкая)
function isValidISODate(dateString) {
  if (!dateString) return false;
  const date = new Date(dateString);
  return !isNaN(date.getTime()) && dateString.includes('T');
}

// Проверка, является ли строка UUID
function isValidUUID(uuid) {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

module.exports = {
  generateUUID,
  generateSellerId,
  generateItemName,
  generatePrice,
  generateStatistics,
  isValidISODate,
  isValidUUID,
};
