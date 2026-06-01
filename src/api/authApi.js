import API from "./axios";
export const registerUser = async (userData) => {
  const response = await API.post("/users/register", userData);
  return response.data;
};

export const loginUser = async (data) => {
  const response = await API.post("/users/login", data);
  return response.data;
};

export const verifyOtp = async (data) => {
  const response = await API.post("/users/verify-otp", data);
  return response.data;
};

export const updateUser = async (id, data) => {
  const response = await API.put(`/users/update/${id}`, data);
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await API.delete(`/users/delete/${id}`);
  return response.data;
};
