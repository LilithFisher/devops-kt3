const request = require('supertest');
const app = require('./app');

describe('API Endpoints', () => {
  test('GET / возвращает строку КТ3 App', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('КТ3 App');
  });

  test('GET /health возвращает JSON { status: "ok" }', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});
