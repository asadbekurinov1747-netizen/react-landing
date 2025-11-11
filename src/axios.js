import axios from "axios";

const api = axios.create({
  baseURL: "https://688b48e92a52cabb9f51071f.mockapi.io/3eok2pok3r",
  headers: {
    "Content-Type": "application/json",
  },
});

// 🚗 Yengil (comfort) mashinalar uchun
export const getCars = () => api.get("/mashinalar");
export const getCar = (id) => api.get(`/mashinalar/${id}`);

// 🚚 Yuk mashinalar (sport) uchun
export const getTrucks = () => api.get("/title");
export const getTruck = (id) => api.get(`/title/${id}`);

export default api;
