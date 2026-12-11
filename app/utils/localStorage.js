
export const getLocalStorage = (key) => {
  try {
    if (typeof window === "undefined") return null;
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("LocalStorage Read Error:", error);
    return null;
  }
};
