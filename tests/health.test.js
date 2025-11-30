const request = require('supertest');






const app = require('../src/app');


describe('GET /health', () => {
  it('should return OK status and uptime', async () => {
    const res = await request(app).get('/health');

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('status', 'ok');
    expect(res.body).toHaveProperty('uptime');
  });
});

