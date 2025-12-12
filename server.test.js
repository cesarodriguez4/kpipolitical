const { describe, it, before, after } = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const app = require('./server');

describe('KPI Political Server', () => {
  describe('GET /', () => {
    it('should serve the index.html page', async () => {
      const response = await request(app).get('/');
      
      assert.strictEqual(response.status, 200);
      assert.ok(response.headers['content-type'].includes('text/html'));
      assert.ok(response.text.includes('KPI INSIGHTS'));
      assert.ok(response.text.includes('Political Ad Intelligence Platform'));
    });

    it('should include the hero section content', async () => {
      const response = await request(app).get('/');
      
      assert.ok(response.text.includes('The Most Complete Political'));
      assert.ok(response.text.includes('Ad Intelligence Platform'));
    });

    it('should include navigation elements', async () => {
      const response = await request(app).get('/');
      
      assert.ok(response.text.includes('Features'));
      assert.ok(response.text.includes('Request Demo'));
      assert.ok(response.text.includes('Log In'));
    });
  });

  describe('GET /health', () => {
    it('should return health check status', async () => {
      const response = await request(app).get('/health');
      
      assert.strictEqual(response.status, 200);
      assert.strictEqual(response.body.status, 'ok');
      assert.ok(response.body.timestamp);
    });

    it('should return valid JSON', async () => {
      const response = await request(app).get('/health');
      
      assert.ok(response.headers['content-type'].includes('application/json'));
    });
  });

  describe('GET /api/info', () => {
    it('should return API information', async () => {
      const response = await request(app).get('/api/info');
      
      assert.strictEqual(response.status, 200);
      assert.strictEqual(response.body.name, 'KPI Political Insights');
      assert.strictEqual(response.body.version, '1.0.0');
      assert.ok(response.body.description);
    });
  });

  describe('SPA Routing', () => {
    it('should serve index.html for unknown routes', async () => {
      const response = await request(app).get('/some/unknown/path');
      
      assert.strictEqual(response.status, 200);
      assert.ok(response.headers['content-type'].includes('text/html'));
      assert.ok(response.text.includes('KPI INSIGHTS'));
    });

    it('should handle hash-style routes', async () => {
      const response = await request(app).get('/features');
      
      assert.strictEqual(response.status, 200);
      assert.ok(response.text.includes('KPI INSIGHTS'));
    });
  });

  describe('Static Files', () => {
    it('should serve static files from public directory', async () => {
      const response = await request(app).get('/index.html');
      
      assert.strictEqual(response.status, 200);
      assert.ok(response.headers['content-type'].includes('text/html'));
    });
  });

  describe('Response Headers', () => {
    it('should have proper content-type for HTML', async () => {
      const response = await request(app).get('/');
      
      assert.ok(response.headers['content-type'].includes('text/html'));
    });

    it('should have proper content-type for JSON endpoints', async () => {
      const response = await request(app).get('/health');
      
      assert.ok(response.headers['content-type'].includes('application/json'));
    });
  });
});

