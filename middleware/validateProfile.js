exports.validateProfile = (req, res, next) => {
  const body = req.body;
  const fields = ['name', 'email', 'title', 'biography'];
  if (!body || fields.some(key => typeof body[key] !== 'string' || !body[key].trim())) {
    return res.status(400).json({ error: 'Name, email, title and biography are required strings' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())) {
    return res.status(400).json({ error: 'Email must be a valid email address' });
  }
  if (body.skills !== undefined && (!Array.isArray(body.skills) ||
      body.skills.some(skill => typeof skill !== 'string' || !skill.trim()))) {
    return res.status(400).json({ error: 'Skills must be an array of nonempty strings' });
  }
  req.profileData = Object.fromEntries(fields.map(key => [key, body[key].trim()]));
  req.profileData.skills = (body.skills || []).map(skill => skill.trim());
  next();
};
