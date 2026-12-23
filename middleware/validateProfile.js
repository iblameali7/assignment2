module.exports = (req, res, next) => {
  const body = req.body || {};
  const fields = ['name', 'email', 'title', 'biography'];
  const invalid = fields.filter(f => typeof body[f] !== 'string' || !body[f].trim());

  if (invalid.length) {
    return res.status(400).json({ error: `Missing or invalid fields: ${invalid.join(', ')}` });
  }
  if (!body.email.includes('@')) {
    return res.status(400).json({ error: 'Invalid email' });
  }
  next();
};