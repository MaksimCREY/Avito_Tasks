// tests/helpers/apiClient.js
const request = require('supertest');

const BASE_URL = 'https://qa-internship.avito.com';

class ApiClient {
  constructor() {
    this.client = request(BASE_URL);
  }

  // Создать объявление (API v1) - парсим ID из статуса
  async createItem(payload) {
    const response = await this.client
      .post('/api/1/item')
      .set('Content-Type', 'application/json')
      .set('Accept', 'application/json')
      .send(payload);

    // Если создание успешно, парсим ID из строки статуса
    if (response.statusCode === 200 && response.body && response.body.status) {
      const match = response.body.status.match(
        /([0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})/i
      );
      if (match) {
        response.body.id = match[1];
      }
    }

    return response;
  }

  // Получить объявление по ID
  async getItemById(id) {
    const response = await this.client.get(`/api/1/item/${id}`).set('Accept', 'application/json');
    return response;
  }

  // Получить все объявления продавца
  async getItemsBySellerId(sellerId) {
    return this.client.get(`/api/1/${sellerId}/item`).set('Accept', 'application/json');
  }

  // Получить статистику
  async getStatistics(id) {
    return this.client.get(`/api/1/statistic/${id}`).set('Accept', 'application/json');
  }

  // Удалить объявление (API v2)
  async deleteItem(id) {
    return this.client.delete(`/api/2/item/${id}`).set('Accept', 'application/json');
  }
}

module.exports = { ApiClient, BASE_URL };
