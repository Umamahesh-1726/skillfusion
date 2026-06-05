import api from "./axios";

export const loginStudent = (
  email: string,
  password: string
) =>
  api.post("/auth/signin", {
    email,
    password,
  });

export const loginAdmin = (
  email: string,
  password: string
) =>
  api.post("/admin/login", {
    email,
    password,
  });

export const registerStudent = (
  data: any
) =>
  api.post(
    "/auth/signup/student",
    data
  );

export const registerInstitute = (
  data: any
) =>
  api.post(
    "/auth/signup/institute",
    data
  );