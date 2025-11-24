import axios from "axios";

//Connect Server URL 
const Api = axios.create({
    baseURL: "https://ass-14-crm.onrender.com",
    headers: {
        "Content-Type": "application/json",
    },
});

// Automatically Token provide on every request
Api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
});

export default Api;



