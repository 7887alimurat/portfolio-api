const model = require('../models/profileModel');

function missing(res) {
  return res.status(404).json({ error: 'Profile not found' });
}

exports.list = (req, res) => res.json(model.findAll());
exports.get = (req, res) => {
  const profile = model.findById(Number(req.params.id));
  return profile ? res.json(profile) : missing(res);
};
exports.create = (req, res) => res.status(201).json(model.create(req.profileData));
exports.update = (req, res) => {
  const profile = model.update(Number(req.params.id), req.profileData);
  return profile ? res.json(profile) : missing(res);
};
exports.remove = (req, res) => {
  return model.remove(Number(req.params.id))
    ? res.json({ message: 'Profile deleted' })
    : missing(res);
};
