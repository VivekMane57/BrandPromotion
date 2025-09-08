// // src/api/axios.js
// import axios from 'axios';

// const axiosInstance = axios.create({
//   baseURL: 'http://localhost:5000/api', // Your backend API base URL
//   headers: {
//     'Content-Type': 'application/json',
//   },
//   // You can add interceptors here if needed
// });

// export default axiosInstance;

// src/api/axios.js
// import axios from 'axios';

// export default axios.create({
//   baseURL: 'http://localhost:5000/api',  // <-- no trailing slash
//   headers: { 'Content-Type': 'application/json' },
// });

// src/api/axios.js
import axios from 'axios';

export default axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

