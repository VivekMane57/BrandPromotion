// import axios from 'axios';

// const API_URL = 'http://localhost:5000/api/campaigns';

// export const createCampaign = (data) => axios.post(API_URL, data);
// export const getCampaigns = (clientId) => axios.get(API_URL, { params: { clientId } });

// src/api/campaignApi.js
import axios from './axios';

export const getCampaigns = (clientId) => {
  return axios.get('/campaigns', {
    params: { clientId },
  });
};

export const createCampaign = (campaignData) => {
  return axios.post('/campaigns', campaignData);
};

export const deleteCampaign = (campaignId) => {
  return axios.delete(`/campaigns/${campaignId}`);
};
