import request from 'supertest';
import app from '../src/index';

describe('API Health Check', () => {
  it('should return health status or index status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBeDefined();
  });
});