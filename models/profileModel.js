// Data is stored in memory and resets when the server restarts.
let profiles = [
  { id: 1, name: 'Amina Sadykova', email: 'amina@example.com', title: 'Web Developer', biography: 'Builds web applications.', skills: ['JavaScript', 'Express'] }
];
let nextId = 2;

exports.findAll = () => profiles;
exports.findById = id => profiles.find(profile => profile.id === id);
exports.create = data => {
  const profile = { ...data, id: nextId++ };
  profiles.push(profile);
  return profile;
};
exports.update = (id, data) => {
  const index = profiles.findIndex(profile => profile.id === id);
  if (index === -1) return null;
  profiles[index] = { ...data, id };
  return profiles[index];
};
exports.remove = id => {
  const index = profiles.findIndex(profile => profile.id === id);
  if (index === -1) return false;
  profiles.splice(index, 1);
  return true;
};
