import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/users",
});

// GET ALL USERS
export const getUsers = async () => {
  const response = await API.get("");
  return response.data;
};

// GET SINGLE USER
export const getUserById = async (id) => {
  const response = await API.get(`/${id}`);
  return response.data;
};

// ADD USER
export const addUser = async (userData) => {
  const response = await API.post("", userData);
  return response.data;
};

// UPDATE USER
export const updateUser = async (id, userData) => {
  const response = await API.put(`/${id}`, userData);
  return response.data;
};

// DELETE USER
export const deleteUser = async (id) => {
  const response = await API.delete(`/${id}`);
  return response.data;
};