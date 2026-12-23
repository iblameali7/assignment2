let profiles = [
  { id: 1, name: 'Alinur', email: 'bajdullaalinur@gmail.com', title: 'Backend Developer', biography: 'Student at AITU' }
];
let nextId = 2;

const findAll = () => profiles;
const findById = (id) => profiles.find(p => p.id === id);

const create = (data) => {
  const profile = { id: nextId++, ...data };
  profiles.push(profile);
  return profile;
};

const update = (id, data) => {
  const profile = findById(id);
  if (!profile) return null;
  Object.assign(profile, data);
  return profile;
};

const remove = (id) => {
  const index = profiles.findIndex(p => p.id === id);
  if (index === -1) return false;
  profiles.splice(index, 1);
  return true;
};

module.exports = { findAll, findById, create, update, remove };