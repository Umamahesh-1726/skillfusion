import api from "./axios";

export const getInstituteDashboard = () => {
  return api.get("/dashboard/institute");
};

export const getInstituteByAdminId = (adminId: number) => {
  return api.get(`/institutes/admin/${adminId}`);
};

export const updateInstitute = (id: number, data: any) => {
  return api.put(`/institutes/${id}`, data);
};

export const getInstituteInquiries = (instituteId: number) => {
  return api.get(`/institutes/${instituteId}/inquiries`);
};

export const getInstituteReviews = (instituteId: number) => {
  return api.get(`/institutes/${instituteId}/reviews`);
};
