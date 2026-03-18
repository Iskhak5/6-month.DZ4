import axios from "axios";

const api = axios.create({
    baseURL: "https://your-project.mokky.dev", // Замени на свой URL от mokky.dev
});

export default api;