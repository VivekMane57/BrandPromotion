// src/api/promoterApi.js
import axios from './axios';

export const getPromoters = () => {
  return axios.get('/promoters');
};

export const addPromoter = (promoterData) => {
  return axios.post('/promoters', promoterData);
};

export const getPromoterProfile = () => {
  return axios.get('/promoter/profile');
};
