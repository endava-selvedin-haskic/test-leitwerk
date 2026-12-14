import request from 'supertest';
import app from '../../src/app';

describe('Integration test for server', () => {
  it('should return 404 for unknown route', async () => {
    const response = await request(app).get('/unknown');
    expect(response.status).toBe(404);
  });
});