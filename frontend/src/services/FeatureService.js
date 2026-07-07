import api from "./api";

export const getFeatures = async () => {
  const response = await api.get("/features");

  return response.data;
};
export const createFeature = async (data) => {
  const response = await api.post("/features", data);

  return response.data;
};
export const updateFeature = async (id, data) => {
  const response = await api.put(`/features/${id}`, data);
  return response.data;
};
export const deleteFeature = async (id) => {
  const response = await api.delete(`/features/${id}`);
  return response.data;
};
export const checkFeature = async (data) => {
  const response = await api.post("/features/check", data);
  return response.data;
};
