const request = require('supertest');
const app = require('../src/app');


describe('Users API', () => {
  it('GET /users should return list of users', async () => {
    const res = await request(app).get('/users');

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('POST /users should create a new user', async () => {
    const res = await request(app)
      .post('/users')
      .send({ name: 'New User' });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body).toHaveProperty('name', 'New User');
  });

  it('POST /users without name should return 400', async () => {
    const res = await request(app)
      .post('/users')
      .send({});

    expect(res.statusCode).toBe(400);
  });
});

