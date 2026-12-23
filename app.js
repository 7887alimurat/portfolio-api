const express = require('express');
const profileRoutes = require('./routes/profileRoutes');
const { notFound, errorHandler } = require('./middleware/errors');

const app = express();
app.use(express.json());
app.use('/api/profiles', profileRoutes);
app.use(notFound);
app.use(errorHandler);

if (require.main === module) {
  app.listen(3000, () => console.log('Portfolio API listening on http://localhost:3000'));
}

module.exports = app;
