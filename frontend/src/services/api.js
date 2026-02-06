import axios from "axios";

const API_URL = "http://localhost:5000/api";

export const getProfile = async () => {
  return await axios.get(`${API_URL}/profile`);
};

export const searchBySkill = async (skill) => {
  return await axios.get(`${API_URL}/projects?skill=${skill}`);
};
