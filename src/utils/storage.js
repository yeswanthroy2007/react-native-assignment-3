import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  USER: '@user_data',
  NOTES: '@notes_data',
  IS_LOGGED_IN: '@is_logged_in',
};

// Auth Utilities
export const signupUser = async (userData) => {
  try {
    await AsyncStorage.setItem(KEYS.USER, JSON.stringify(userData));
    await AsyncStorage.setItem(KEYS.IS_LOGGED_IN, 'true');
    return true;
  } catch (error) {
    console.error('Signup error', error);
    return false;
  }
};

export const loginUser = async (email, password) => {
  try {
    const storedUser = await AsyncStorage.getItem(KEYS.USER);
    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (user.email === email && user.password === password) {
        await AsyncStorage.setItem(KEYS.IS_LOGGED_IN, 'true');
        return true;
      }
    }
    return false;
  } catch (error) {
    console.error('Login error', error);
    return false;
  }
};

export const logoutUser = async () => {
  await AsyncStorage.setItem(KEYS.IS_LOGGED_IN, 'false');
};

export const getUser = async () => {
  const user = await AsyncStorage.getItem(KEYS.USER);
  return user ? JSON.parse(user) : null;
};

export const checkLoginStatus = async () => {
  const status = await AsyncStorage.getItem(KEYS.IS_LOGGED_IN);
  return status === 'true';
};

// Notes Utilities
export const getNotes = async () => {
  const notes = await AsyncStorage.getItem(KEYS.NOTES);
  return notes ? JSON.parse(notes) : [];
};

export const addNote = async (note) => {
  const notes = await getNotes();
  const newNotes = [...notes, { ...note, id: Date.now().toString() }];
  await AsyncStorage.setItem(KEYS.NOTES, JSON.stringify(newNotes));
  return newNotes;
};

export const deleteNote = async (id) => {
  const notes = await getNotes();
  const newNotes = notes.filter(n => n.id !== id);
  await AsyncStorage.setItem(KEYS.NOTES, JSON.stringify(newNotes));
  return newNotes;
};
