import request from 'supertest';
import app from '../src/index';

describe('API Health Check', () => {
  it('should return health status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.status).toBe('UP');
  });

  it('should return 404 for unknown routes', async () => {
    const res = await request(app).get('/api/unknown');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });
});

describe('Authentication Endpoints', () => {
  const testUser = {
    username: `testuser_${Date.now()}`,
    email: `test_${Date.now()}@example.com`,
    pwd: 'password123',
  };

  it('should register a new user', async () => {
    const res = await request(app).post('/api/users/register').send(testUser);
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.username).toBe(testUser.username);
  });

  it('should reject duplicate registration', async () => {
    const res = await request(app).post('/api/users/register').send(testUser);
    expect(res.status).toBe(409);
  });

  it('should login with valid credentials', async () => {
    const res = await request(app).post('/api/users/login').send({
      email: testUser.email,
      pwd: testUser.pwd,
    });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
  });

  it('should reject login with wrong password', async () => {
    const res = await request(app).post('/api/users/login').send({
      email: testUser.email,
      pwd: 'wrongpassword',
    });
    expect(res.status).toBe(401);
  });
});

describe('Validation', () => {
  it('should reject registration with short password', async () => {
    const res = await request(app).post('/api/users/register').send({
      username: 'test',
      email: 'test@example.com',
      pwd: '123',
    });
    expect(res.status).toBe(400);
  });

  it('should reject registration with invalid email', async () => {
    const res = await request(app).post('/api/users/register').send({
      username: 'test',
      email: 'invalid-email',
      pwd: 'password123',
    });
    expect(res.status).toBe(400);
  });
});
