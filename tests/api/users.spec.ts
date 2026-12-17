import { test, expect } from '@playwright/test';
// API testing sample against the public JSONPlaceholder test API
test.describe('API sample', () => {
  test('GET /users returns a valid user list', async ({ request }) => {
    const res = await request.get('https://jsonplaceholder.typicode.com/users');
    expect(res.ok()).toBeTruthy();
    const users = await res.json();
    expect(Array.isArray(users)).toBeTruthy();
    expect(users[0]).toHaveProperty('email');
  });
  test('POST /posts creates a resource', async ({ request }) => {
    const res = await request.post('https://jsonplaceholder.typicode.com/posts', { data: { title: 'sdet-sample', body: 'portfolio', userId: 1 } });
    expect(res.status()).toBe(201);
    expect((await res.json()).title).toBe('sdet-sample');
  });
});
