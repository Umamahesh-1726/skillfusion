import api from "./axios";

export const getAllCourses = () => {
  return api.get("/courses");
};

export const getCourseById = (id: number) => {
  return api.get(`/courses/${id}`);
};

export const searchCourses = (params: {
  query?: string;
  category?: string;
  maxPrice?: number;
  mode?: string;
  city?: string;
}) => {
  return api.get("/courses/search", { params });
};

export const getCoursesByInstitute = (instituteId: number) => {
  return api.get(`/courses/institute/${instituteId}`);
};
