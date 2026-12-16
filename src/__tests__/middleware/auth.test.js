const request = require('supertest');
const express = require('express');
const apiAuth = require('../../middleware/auth');

const app = express();
app.use(apiAuth);
app.get('/', (req, res) => res.status(200).json({ message: 'Hello, world!' }));

test('should return 403 if no API key is provided', async () => {
  const response = await request(app).get('/');
  expect(response.statusCode).toBe(403);
  expect(response.body.error).toBe('Forbidden');
});

test('should return 200 if valid API key is provided', async () => {
  process.env.API_KEY = 'test_key';
  const response = await request(app).get('/').set('x-api-key', 'test_key');
  expect(response.statusCode).toBe(200);
  expect(response.body.message).toBe('Hello, world!');
});
