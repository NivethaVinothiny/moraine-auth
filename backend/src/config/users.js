// Mock user store — this project intentionally has no database.
// These are the demo credentials shown in the README.
export const users = [
  {
    id: 'usr_01',
    name: 'Ari Calder',
    email: 'demo@moraine.app',
    password: 'Summit@2026',
    role: 'Expedition Lead',
  },
  {
    id: 'usr_02',
    name: 'Noor Ellison',
    email: 'guide@moraine.app',
    password: 'Basecamp#88',
    role: 'Trail Guide',
  },
];

export const findUserByEmail = (email) =>
  users.find((user) => user.email.toLowerCase() === String(email).trim().toLowerCase());

export const findUserById = (id) => users.find((user) => user.id === id);

export const toPublicUser = ({ password, ...rest }) => rest;
