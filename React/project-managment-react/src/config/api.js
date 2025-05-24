import axios from "axios";

const API_BASE_URL = "http://localhost:5454"; // ✅ Define it here

const api = axios.create({
  baseURL: API_BASE_URL,
});

const jwt = localStorage.getItem("jwt");
if (jwt) {
  api.defaults.headers.common["Authorization"] = `Bearer ${jwt}`;
}
api.defaults.headers.post["Content-Type"] = "application/json";

export default api;
