// import axios from "axios";


// const api = axios.create({

// baseURL: process.env.NEXT_PUBLIC_API_URL,

// withCredentials:true,

// });


// export default api;


import axios from "axios";

const api = axios.create({
  baseURL:
    typeof window === "undefined"
      ? `${process.env.BACKEND_URL || "http://localhost:5000"}/api`
      : process.env.NEXT_PUBLIC_API_URL || "/api",

  withCredentials: true,
});

export default api;