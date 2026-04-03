const { ApiClient } = require('./helpers/apiClient');
const {
  generateSellerId,
  generateItemName,
  generatePrice,
  generateStatistics,
} = require('./helpers/dataGenerator');

const api = new ApiClient();

describe('Негативные тесты API объявлений', () => {
  test('TC-NEG-001: Создание без sellerID', async () => {
    const payload = {
      name: generateItemName(),
      price: generatePrice(),
      statistics: generateStatistics(),
    };

    const response = await api.createItem(payload);
    expect(response.statusCode).toBe(400);
  });

  test('TC-NEG-002: Создание с пустым name', async () => {
    const payload = {
      sellerID: generateSellerId(),
      name: '',
      price: generatePrice(),
      statistics: generateStatistics(),
    };

    const response = await api.createItem(payload);
    expect(response.statusCode).toBe(400);
  });

  test('TC-NEG-003: Создание с price = 0', async () => {
    const payload = {
      sellerID: generateSellerId(),
      name: generateItemName(),
      price: 0,
      statistics: generateStatistics(),
    };

    const response = await api.createItem(payload);
    expect(response.statusCode).toBe(400);
  });

  test('TC-NEG-004: Создание с price в виде строки', async () => {
    const payload = {
      sellerID: generateSellerId(),
      name: generateItemName(),
      price: 'abc',
      statistics: generateStatistics(),
    };

    const response = await api.createItem(payload);
    expect(response.statusCode).toBe(400);
  });

  test('TC-NEG-005: Создание без statistics (likes обязателен)', async () => {
    const payload = {
      sellerID: generateSellerId(),
      name: generateItemName(),
      price: generatePrice(),
    };

    const response = await api.createItem(payload);
    expect(response.statusCode).toBe(400);
    expect(response.body.result.message).toContain('likes обязательно');
  });

  test('TC-NEG-006: Получение несуществующего ID (не UUID)', async () => {
    const response = await api.getItemById('999999999');
    expect(response.statusCode).toBe(400);
  });

  test('TC-NEG-007: Получение с некорректным форматом ID', async () => {
    const response = await api.getItemById('abc');
    expect(response.statusCode).toBe(400);
  });

  test('TC-NEG-008: Статистика для несуществующего ID', async () => {
    const response = await api.getStatistics('999999999');
    expect(response.statusCode).toBe(400);
  });

  test('TC-NEG-009: Удаление несуществующего объявления', async () => {
    const response = await api.deleteItem('999999999');
    expect(response.statusCode).toBe(400);
  });

  test('TC-NEG-010: Получение объявлений продавца без объявлений', async () => {
    const newSellerId = generateSellerId();
    const response = await api.getItemsBySellerId(newSellerId);

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBe(0);
  });
});
