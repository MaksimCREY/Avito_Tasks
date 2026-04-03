const { ApiClient } = require('./helpers/apiClient');
const {
  generateSellerId,
  generateItemName,
  generatePrice,
  generateStatistics,
} = require('./helpers/dataGenerator');

const api = new ApiClient();

describe('E2E сценарии', () => {
  test('TC-E2E-001: Полный жизненный цикл объявления', async () => {
    const sellerId = generateSellerId();
    const itemName = generateItemName();
    const itemPrice = generatePrice();
    const statistics = generateStatistics();

    // 1. Создание
    const createResponse = await api.createItem({
      sellerID: sellerId,
      name: itemName,
      price: itemPrice,
      statistics: statistics, // Добавили обязательное поле
    });
    expect(createResponse.statusCode).toBe(200);
    const itemId = createResponse.body.id;

    // 2. Получение по ID
    const getResponse = await api.getItemById(itemId);
    expect(getResponse.statusCode).toBe(200);
    expect(getResponse.body[0].name).toBe(itemName);
    expect(getResponse.body[0].price).toBe(itemPrice);

    // 3. Получение статистики
    const statsResponse = await api.getStatistics(itemId);
    expect(statsResponse.statusCode).toBe(200);
    expect(statsResponse.body[0]).toHaveProperty('likes');
    expect(statsResponse.body[0]).toHaveProperty('viewCount');
    expect(statsResponse.body[0]).toHaveProperty('contacts');

    // 4. Удаление
    const deleteResponse = await api.deleteItem(itemId);
    expect(deleteResponse.statusCode).toBe(200);

    // 5. Проверка, что объявление удалено
    const getDeletedResponse = await api.getItemById(itemId);
    expect(getDeletedResponse.statusCode).toBe(404);
  });

  test('TC-E2E-002: Продавец с несколькими объявлениями', async () => {
    const sellerId = generateSellerId();
    const itemIds = [];

    // Создаем 3 объявления
    for (let i = 0; i < 3; i++) {
      const response = await api.createItem({
        sellerID: sellerId,
        name: generateItemName(),
        price: generatePrice(),
        statistics: generateStatistics(), // Добавили обязательное поле
      });
      expect(response.statusCode).toBe(200);
      itemIds.push(response.body.id);
    }

    // Получаем все объявления продавца
    const getResponse = await api.getItemsBySellerId(sellerId);
    expect(getResponse.statusCode).toBe(200);
    expect(getResponse.body.length).toBe(3);

    // Удаляем 1 объявление
    await api.deleteItem(itemIds[0]);

    // Проверяем, что осталось 2
    const getAfterDeleteResponse = await api.getItemsBySellerId(sellerId);
    expect(getAfterDeleteResponse.body.length).toBe(2);

    // Чистка остальных
    for (let i = 1; i < itemIds.length; i++) {
      await api.deleteItem(itemIds[i]);
    }
  });
});
