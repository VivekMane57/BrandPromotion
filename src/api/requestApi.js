// import axios from 'axios';

// const API_URL = 'http://localhost:5000/api/requests';

// export const updateRequestStatus = (requestId, status) =>
//   axios.put(`${API_URL}/${requestId}/status`, { status });

// src/api/requestApi.js
// import axios from './axios';

// export const getRequests = () => {
//   return axios.get('/promoter/requests');
// };

// export const updateRequestStatus = (requestId, status) => {
//   return axios.put(`/promoter/requests/${requestId}/status`, { status });
// };

// import axios from './axios';

// // GET all requests for this promoter
// export const getRequests = () => {
//   return axios.get('/promoter/requests');
// };

// // Update a single request’s status
// export const updateRequestStatus = (requestId, status) => {
//   return axios.put(`/promoter/requests/${requestId}`, { status });
// };


// src/api/requestApi.js
// src/api/requestApi.js
import axios from './axios';

export const getRequests   = () => axios.get('/promoter/requests');
export const createRequest = (data) => axios.post('/promoter/requests', data);
export const updateRequest = (id, status) => axios.put(`/promoter/requests/${id}`, { status });

