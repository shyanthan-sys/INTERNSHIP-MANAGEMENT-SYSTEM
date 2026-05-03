import axios from 'axios';

const API_URL = 'http://localhost:5000/internships';

export const getInternships = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getAnalytics = async () => {
  const response = await axios.get('http://localhost:5000/analytics');
  return response.data;
};

export const createInternship = async (data) => {
  const response = await axios.post(API_URL, data);
  return response.data;
};

export const updateInternship = async (id, data) => {
  const response = await axios.put(`${API_URL}/${id}`, data);
  return response.data;
};

export const deleteInternship = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

export const exportInternships = () => {
  window.open(`${API_URL}/export`, '_blank');
};
