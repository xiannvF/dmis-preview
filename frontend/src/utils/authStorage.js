const REGISTERED_USERS_KEY = 'registeredUsers';

export const defaultUsers = [
  { id: 1, name: 'John Donor', email: 'donor@example.com', password: 'Password123!', role: 'Donator' },
  { id: 2, name: 'Jane Staff', email: 'staff@example.com', password: 'Password123!', role: 'Staff' },
  { id: 3, name: 'Mike Manager', email: 'manager@example.com', password: 'Password123!', role: 'Manager' }
];

export const getRegisteredUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(REGISTERED_USERS_KEY) || '[]');
  } catch (error) {
    return [];
  }
};

export const saveRegisteredUsers = (users) => {
  localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users));
};

export const addRegisteredUser = (user) => {
  const users = getRegisteredUsers();
  users.push(user);
  saveRegisteredUsers(users);
};

const normalizeEmail = (email) => String(email || '').trim().toLowerCase();
const normalizePassword = (password) => String(password || '').trim();

export const findUserByCredentials = (email, password) => {
  const allUsers = [...defaultUsers, ...getRegisteredUsers()];
  const normalizedEmail = normalizeEmail(email);
  const normalizedPassword = normalizePassword(password);

  return allUsers.find(
    (user) =>
      normalizeEmail(user.email) === normalizedEmail &&
      normalizePassword(user.password) === normalizedPassword
  ) || null;
};

export const emailExists = (email) => {
  const allUsers = [...defaultUsers, ...getRegisteredUsers()];
  const normalizedEmail = normalizeEmail(email);
  return allUsers.some((user) => normalizeEmail(user.email) === normalizedEmail);
};
