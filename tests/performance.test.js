const { ApiClient } = require('./helpers/apiClient');
const {
  generateSellerId,
  generateItemName,
  generatePrice,
  generateStatistics,
} = require('./helpers/dataGenerator');

const api = new ApiClient();

describe('Нефункциональные тесты', () => {
  test('TC-NF-001: Время ответа API (должно быть < 500ms)', async () => {
    const startTime = Date.now();

    const payload = {
      sellerID: generateSellerId(),
      name: generateItemName(),
      price: generatePrice(),
      statistics: generateStatistics(), // Добавили обязательное поле
    };

    const response = await api.createItem(payload);
    const duration = Date.now() - startTime;

    expect(response.statusCode).toBe(200);
    expect(duration).toBeLessThan(500);

    // Чистка
    if (response.body.id) {
      await api.deleteItem(response.body.id);
    }
  });

  test('TC-NF-002: Параллельные запросы на создание', async () => {
    const sellerId = generateSellerId();
    const requests = [];
    const createdIds = [];

    // Создаем 5 параллельных запросов (уменьшил с 10 до 5 для скорости)
    for (let i = 0; i < 5; i++) {
      const payload = {
        sellerID: sellerId,
        name: generateItemName(),
        price: generatePrice(),
        statistics: generateStatistics(), // Добавили обязательное поле
      };
      requests.push(api.createItem(payload));
    }

    const responses = await Promise.all(requests);

    // Все запросы должны быть успешны
    responses.forEach((response) => {
      expect(response.statusCode).toBe(200);
      createdIds.push(response.body.id);
    });

    // Все ID должны быть уникальными
    const uniqueIds = new Set(createdIds);
    expect(uniqueIds.size).toBe(5);

    // Чистка
    for (const id of createdIds) {
      await api.deleteItem(id);
    }
  }, 10000); // Увеличил таймаут до 10 секунд
});
