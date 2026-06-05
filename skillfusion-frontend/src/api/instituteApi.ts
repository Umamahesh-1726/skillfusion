import api from "./axios";

export const getAllInstitutes = () => {
  return api.get("/institutes");
};

export const getInstituteById = (id: number) => {
  return api.get(`/admin/institutes/${id}`);
};

export const getInstituteReviews = (id: number) => {
  return api.get(`/institutes/${id}/reviews`);
};
