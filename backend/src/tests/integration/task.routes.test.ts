import request from 'supertest';
import app from '../../app';

describe('Task Routes', () => {
  let token: string;

  beforeAll(async () => {
    const res = await request(app).post('/api/auth/register').send({
      email: 'test@test.com',
      password: 'password123',
      name: 'Test User'
    });
    token = res.body.token;
  });

  test('POST /api/tasks should create task', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Integration Test Task' });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
  });

  test('GET /api/tasks should return tasks', async () => {
    const res = await request(app)
      .get('/api/tasks')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});