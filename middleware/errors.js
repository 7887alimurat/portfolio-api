exports.notFound = (req, res) => res.status(404).json({ error: 'Route not found' });

exports.errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  if (err.status === 413) return res.status(413).json({ error: 'Request body too large' });
  console.error(err);
  return res.status(500).json({ error: 'Internal server error' });
};
