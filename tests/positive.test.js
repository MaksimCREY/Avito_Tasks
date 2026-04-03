const { ApiClient } = require('./helpers/apiClient');
const { 
  generateSellerId, 
  generateItemName, 
  generatePrice, 
  generateStatistics,
  isValidUUID 
} = require('./helpers/dataGenerator');

const api = new ApiClient();
let createdItems = [];

describe('Позитивные тесты API объявлений', () => {
  
  afterEach(async () => {
    for (const itemId of createdItems) {
      try {
        await api.deleteItem(itemId);
      } catch (e) {
        // Игнорируем ошибки при удалении
        console.log(`Failed to delete ${itemId}: ${e.message}`);
      }
    }
    createdItems = [];
  });

  test('TC-POS-001: Создание объявления с минимальными полями', async () => {
    const payload = {
      sellerID: generateSellerId(),
      name: generateItemName(),
      price: generatePrice(),
      statistics: generateStatistics()
    };

    const response = await api.createItem(payload);

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toContain('Сохранили объявление');
    expect(isValidUUID(response.body.id)).toBe(true);
    createdItems.push(response.body.id);
  });

  test('TC-POS-002: Создание объявления со всеми полями', async () => {
    const payload = {
      sellerID: generateSellerId(),
      name: generateItemName(),
      price: generatePrice(),
      statistics: { likes: 100, viewCount: 500, contacts: 25 }
    };

    const response = await api.createItem(payload);
    expect(response.statusCode).toBe(200);
    expect(isValidUUID(response.body.id)).toBe(true);
    createdItems.push(response.body.id);
  });

  test('TC-POS-003: Получение объявления по ID', async () => {
    const sellerId = generateSellerId();
    const itemName = generateItemName();
    const itemPrice = generatePrice();
    
    const createResponse = await api.createItem({
      sellerID: sellerId,
      name: itemName,
      price: itemPrice,
      statistics: generateStatistics()
    });
    
    const itemId = createResponse.body.id;
    createdItems.push(itemId);

    const getResponse = await api.getItemById(itemId);

    expect(getResponse.statusCode).toBe(200);
    const item = getResponse.body[0];
    expect(item.id).toBe(itemId);
    expect(item.sellerId).toBe(sellerId);
    expect(item.name).toBe(itemName);
    expect(item.price).toBe(itemPrice);
    expect(item.createdAt).toBeTruthy();
  });

  test('TC-POS-004: Получение всех объявлений продавца', async () => {
    const sellerId = generateSellerId();
    
    for (let i = 0; i < 3; i++) {
      const response = await api.createItem({
        sellerID: sellerId,
        name: generateItemName(),
        price: generatePrice(),
        statistics: generateStatistics()
      });
      createdItems.push(response.body.id);
    }

    const getResponse = await api.getItemsBySellerId(sellerId);
    expect(getResponse.statusCode).toBe(200);
    expect(getResponse.body.length).toBe(3);
    getResponse.body.forEach(item => {
      expect(item.sellerId).toBe(sellerId);
    });
  });

  test('TC-POS-005: Получение статистики по объявлению', async () => {
    const createResponse = await api.createItem({
      sellerID: generateSellerId(),
      name: generateItemName(),
      price: generatePrice(),
      statistics: generateStatistics()
    });
    
    const itemId = createResponse.body.id;
    createdItems.push(itemId);

    const statsResponse = await api.getStatistics(itemId);
    expect(statsResponse.statusCode).toBe(200);
    
    const stats = statsResponse.body[0];
    expect(stats).toHaveProperty('likes');
    expect(stats).toHaveProperty('viewCount');
    expect(stats).toHaveProperty('contacts');
  });

  test('TC-POS-006: Удаление объявления (API v2)', async () => {
    const createResponse = await api.createItem({
      sellerID: generateSellerId(),
      name: generateItemName(),
      price: generatePrice(),
      statistics: generateStatistics()
    });
    
    const itemId = createResponse.body.id;

    const deleteResponse = await api.deleteItem(itemId);
    expect(deleteResponse.statusCode).toBe(200);

    const getResponse = await api.getItemById(itemId);
    expect(getResponse.statusCode).toBe(404);
  });
});