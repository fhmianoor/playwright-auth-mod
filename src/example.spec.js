const { test, expect } = require('@playwright/test');
const fs = require('node:fs/promises');
const http = require('node:http');
const { saveAuthState } = require('./auth.helper');

test('logs in and saves browser auth state', async ({ page }, testInfo) => {
  const server = http.createServer((request, response) => {
    if (request.url === '/login') {
      response.writeHead(200, { 'content-type': 'text/html' });
      response.end(`<form onsubmit="event.preventDefault(); localStorage.setItem('auth-token', 'demo-token'); location.href='/dashboard'">
        <input name="username"><input name="password" type="password"><button type="submit">Sign in</button>
      </form>`);
      return;
    }

    if (request.url === '/dashboard') {
      response.writeHead(200, { 'content-type': 'text/html' });
      response.end('<h1>Dashboard</h1>');
      return;
    }

    response.writeHead(404);
    response.end();
  });

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });

  try {
    const address = server.address();
    const savePath = testInfo.outputPath('auth', 'user.json');
    await saveAuthState(page, {
      loginUrl: `http://127.0.0.1:${address.port}/login`,
      username: 'demo-user',
      password: 'demo-password',
      savePath,
      expectedUrlPattern: '**/dashboard',
    });

    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    const state = JSON.parse(await fs.readFile(savePath, 'utf8'));
    expect(state.origins[0].localStorage).toContainEqual({
      name: 'auth-token',
      value: 'demo-token',
    });
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});
