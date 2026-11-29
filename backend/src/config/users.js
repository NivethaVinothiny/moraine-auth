// Mock user store — this project intentionally has no database.
// These are the demo credentials shown on the login page and in the README.
export const users = [
  {
    id: 'usr_01',
    name: 'Isha Raman',
    email: 'studio@canvasdiaries.com',
    password: 'Canvas@2026',
    role: 'Founder & Lead Artist',
  },
  {
    id: 'usr_02',
    name: 'Kavin Arul',
    email: 'artist@canvasdiaries.com',
    password: 'Palette#24',
    role: 'Mural Artist',
  },
];

export const findUserByEmail = (email) =>
  users.find((user) => user.email.toLowerCase() === String(email).trim().toLowerCase());

export const findUserById = (id) => users.find((user) => user.id === id);

export const toPublicUser = ({ password, ...rest }) => rest;
