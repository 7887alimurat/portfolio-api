const { test } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../app');

test('profile API lifecycle and errors', async () => {
  const server = app.listen(0);
  await new Promise(resolve => server.once('listening', resolve));
  const base = 'http://localhost:' + server.address().port;
  const request = async (path, method = 'GET', body) => {
    const response = await fetch(base + path, {
      method,
      headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
      body
    });
    return { status: response.status, data: await response.json() };
  };
  const profile = { name: 'Dana Ali', email: 'dana@example.com', title: 'Designer', biography: 'Designs interfaces.', skills: ['Figma'] };
  try {
    assert.equal((await request('/api/profiles')).status, 200);
    const created = await request('/api/profiles', 'POST', JSON.stringify(profile));
    assert.equal(created.status, 201);
    const path = '/api/profiles/' + created.data.id;
    assert.equal((await request(path)).data.name, profile.name);
    const updated = await request(path, 'PUT', JSON.stringify({ ...profile, title: 'Lead Designer' }));
    assert.equal(updated.status, 200);
    assert.equal(updated.data.title, 'Lead Designer');
    assert.equal((await request('/api/profiles', 'POST', '{}')).status, 400);
    assert.equal((await request('/api/profiles', 'POST', '{')).status, 400);
    assert.equal((await request(path, 'PUT', '{}')).status, 400);
    assert.equal((await request(path, 'DELETE')).status, 200);
    assert.equal((await request(path)).status, 404);
    assert.equal((await request(path, 'DELETE')).status, 404);
    assert.equal((await request('/missing')).status, 404);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
