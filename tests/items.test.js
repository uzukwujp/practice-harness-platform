import request from 'supertest';
import app from '../src/app.mjs';
import itemsService from '../src/services/itemsService.mjs';

// Mock the itemsService methods
jest.mock('../src/services/itemsService.js');

describe('Items API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/items', () => {
    it('should return all items', async () => {
      const mockItems = [
        { id: 1, name: 'Test Item 1', description: 'Test Description 1' },
        { id: 2, name: 'Test Item 2', description: 'Test Description 2' }
      ];
      
      itemsService.getAllItems.mockReturnValue(mockItems);
      
      const response = await request(app)
        .get('/api/items')
        .expect('Content-Type', /json/)
        .expect(200);
      
      expect(response.body).toEqual(mockItems);
      expect(itemsService.getAllItems).toHaveBeenCalledTimes(1);
    });
  });

  describe('GET /api/items/:id', () => {
    it('should return a single item when it exists', async () => {
      const mockItem = { id: 1, name: 'Test Item', description: 'Test Description' };
      
      itemsService.getItemById.mockReturnValue(mockItem);
      
      const response = await request(app)
        .get('/api/items/1')
        .expect('Content-Type', /json/)
        .expect(200);
      
      expect(response.body).toEqual(mockItem);
      expect(itemsService.getItemById).toHaveBeenCalledWith('1');
    });

    it('should return 404 when item does not exist', async () => {
      itemsService.getItemById.mockReturnValue(null);
      
      await request(app)
        .get('/api/items/999')
        .expect('Content-Type', /json/)
        .expect(404);
    });
  });

  describe('POST /api/items', () => {
    it('should create a new item with valid data', async () => {
      const newItem = { name: 'New Item', description: 'New Description' };
      const createdItem = { id: 4, ...newItem };
      
      itemsService.createItem.mockReturnValue(createdItem);
      
      const response = await request(app)
        .post('/api/items')
        .send(newItem)
        .expect('Content-Type', /json/)
        .expect(201);
      
      expect(response.body).toEqual(createdItem);
      expect(itemsService.createItem).toHaveBeenCalledWith(newItem);
    });

    it('should return 400 when name is missing', async () => {
      const invalidItem = { description: 'Missing name' };
      
      await request(app)
        .post('/api/items')
        .send(invalidItem)
        .expect('Content-Type', /json/)
        .expect(400);
    });

    it('should return 400 when description is missing', async () => {
      const invalidItem = { name: 'Missing description' };
      
      await request(app)
        .post('/api/items')
        .send(invalidItem)
        .expect('Content-Type', /json/)
        .expect(400);
    });
  });

  describe('Health Check', () => {
    it('should return OK status', async () => {
      const response = await request(app)
        .get('/health')
        .expect('Content-Type', /json/)
        .expect(200);
      
      expect(response.body).toHaveProperty('status', 'OK');
      expect(response.body).toHaveProperty('timestamp');
    });
  });
});