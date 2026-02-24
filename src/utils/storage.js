// src/utils/storage.js
export const loadData = (key) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
};

export const saveData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};