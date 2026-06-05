import api from "./axios";

export const addToWishlist = (courseId: number, email: string) => {
  return api.post(`/students/courses/${courseId}/wishlist?email=${encodeURIComponent(email)}`);
};

export const getWishlist = (email: string) => {
  return api.get(`/students/wishlist?email=${encodeURIComponent(email)}`);
};

export const sendInquiry = (courseId: number, email: string, message: string) => {
  return api.post(`/students/courses/${courseId}/inquiry?email=${encodeURIComponent(email)}`, message, {
    headers: { "Content-Type": "text/plain" },
  });
};

export const getInquiries = (email: string) => {
  return api.get(`/students/inquiries?email=${encodeURIComponent(email)}`);
};

export const submitReview = (courseId: number, email: string, review: { rating: number; comment: string }) => {
  return api.post(`/students/courses/${courseId}/review?email=${encodeURIComponent(email)}`, review);
};

export const getStudentDashboard = () => {
  return api.get("/dashboard/student");
};
