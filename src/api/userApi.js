// src/api/userApi.js
import axios from './axios';

export const getUsers = () => {
  return axios.get('/admin/users');
};

export const deleteUser = (userId) => {
  return axios.delete(`/admin/users/${userId}`);
};
