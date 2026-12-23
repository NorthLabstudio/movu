const API_URL = import.meta.env.VITE_API_URL;

console.log("VITE CONFIG:", {
  mode: import.meta.env.MODE,
  apiUrl: API_URL
});

export default API_URL;