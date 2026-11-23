import axios from "axios";

const api = axios.create({
  baseURL: "https://simple-budget-tracker-backend-2.onrender.com/api",
  headers:{
    "Content-Type":"application/json"
  }
});

export default api;