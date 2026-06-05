import api from "./axios";

export const getAllCourses = () => {
  return api.get("/courses");
};

export const getCourseById = (id: number) => {
  return api.get(`/courses/${id}`);
};

export const searchCourses = (params: any) => {
  return api.get("/courses/search", {
    params,
  });
};