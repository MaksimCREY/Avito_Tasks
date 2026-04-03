const { ApiClient } = require('./helpers/apiClient');
const { 
  generateSellerId, 
  generateItemName, 
  generatePrice, 
  generateStatistics
} = require('./helpers/dataGenerator');

const api = new ApiClient();
let createdItems = [];

describe('Corner cases тесты', () => {

  afterEach(async () => {
    for (const id of createdItems) {
      try {
        await api.deleteItem(id);
      } catch (e) {
        console.log(`Failed to delete ${id}: ${e.message}`);
      }
    }
    createdItems = [];
  });

  test('TC-CRN-001: Идемпотентность создания', async () => {
    const payload = {
      sellerID: generateSellerId(),
      name: 'Same Name Repeated',
      price: 500,
      statistics: generateStatistics()
    };

    const response1 = await api.createItem(payload);
    const response2 = await api.createItem(payload);

    expect(response1.statusCode).toBe(200);
    expect(response2.statusCode).toBe(200);
    
    const id1 = response1.body.id;
    const id2 = response2.body.id;
    
    expect(id1).toBeDefined();
    expect(id2).toBeDefined();
    expect(id1).not.toBe(id2);
    
    createdItems.push(id1, id2);
  });

  test('TC-CRN-002: Спецсимволы в name', async () => {
    const specialChars = '!@#$%^&*()_+{}[]:;"\'<>,.?/\\|~';
    const payload = {
      sellerID: generateSellerId(),
      name: specialChars,
      price: generatePrice(),
      statistics: generateStatistics()
    };

    const response = await api.createItem(payload);
    expect(response.statusCode).toBe(200);
    
    const itemId = response.body.id;
    createdItems.push(itemId);
    
    const getResponse = await api.getItemById(itemId);
    expect(getResponse.body[0].name).toBe(specialChars);
  });

  test('TC-CRN-003: Очень длинный name (1000 символов)', async () => {
    const longName = 'A'.repeat(1000);
    const payload = {
      sellerID: generateSellerId(),
      name: longName,
      price: generatePrice(),
      statistics: generateStatistics()
    };

    const response = await api.createItem(payload);
    if (response.statusCode === 200) {
      createdItems.push(response.body.id);
      const getResponse = await api.getItemById(response.body.id);
      expect(getResponse.body[0].name.length).toBe(1000);
    } else {
      expect(response.statusCode).toBe(400);
    }
  });

  test('TC-CRN-004: Максимальный price', async () => {
    const payload = {
      sellerID: generateSellerId(),
      name: generateItemName(),
      price: 9999999999,
      statistics: generateStatistics()
    };

    const response = await api.createItem(payload);
    expect([200, 400]).toContain(response.statusCode);
    if (response.statusCode === 200) {
      createdItems.push(response.body.id);
    }
  });

  test('TC-CRN-005: Минимальный price = 1', async () => {
    const payload = {
      sellerID: generateSellerId(),
      name: generateItemName(),
      price: 1,
      statistics: generateStatistics()
    };

    const response = await api.createItem(payload);
    expect([200, 400]).toContain(response.statusCode);
    if (response.statusCode === 200) {
      createdItems.push(response.body.id);
    }
  });

  test('TC-CRN-006: Два объявления с одинаковыми полями', async () => {
    const sellerId = generateSellerId();
    const sameName = 'Duplicate Item';
    const samePrice = 777;
    
    const payload = {
      sellerID: sellerId,
      name: sameName,
      price: samePrice,
      statistics: generateStatistics()
    };

    const response1 = await api.createItem(payload);
    const response2 = await api.createItem(payload);
    
    expect(response1.statusCode).toBe(200);
    expect(response2.statusCode).toBe(200);
    
    expect(response1.body.id).not.toBe(response2.body.id);
    
    createdItems.push(response1.body.id, response2.body.id);
  });
});