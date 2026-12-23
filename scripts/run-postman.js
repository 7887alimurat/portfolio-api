const newman = require('newman');
const app = require('../app');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

const server = app.listen(3000, '127.0.0.1', () => {
  newman.run({
    collection: path.join(root, 'postman', 'Portfolio.postman_collection.json'),
    reporters: ['cli']
  }, (err, summary) => {
    try {
      if (err) throw err;
      const results = summary.run.executions.map(e => ({
        name: e.item.name,
        method: e.request.method,
        url: e.request.url.toString(),
        status: e.response.code,
        statusText: e.response.status,
        body: JSON.parse(e.response.stream.toString()),
        assertions: (e.assertions || []).map(a => ({ name: a.assertion, passed: !a.error }))
      }));
      fs.writeFileSync(path.join(root, 'docs', 'postman-results.json'), JSON.stringify(results, null, 2));
      if (summary.run.failures.length) process.exitCode = 1;
    } catch (error) {
      console.error(error);
      process.exitCode = 1;
    } finally {
      server.close();
    }
  });
});
server.on('error', error => { console.error(error); process.exitCode = 1; });