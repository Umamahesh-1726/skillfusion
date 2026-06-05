import { useEffect, useState } from "react";

import { getAllCourses } from "../../api/courseApi";

import { Course } from "../../types/Course";

import CourseCard from "../../components/CourseCard";

import Navbar from "../../components/Navbar";

export default function Courses() {
  const [courses, setCourses] =
    useState<Course[]>([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response =
        await getAllCourses();

      setCourses(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="p-6 mx-auto max-w-7xl">

        <h1 className="mb-6 text-3xl font-bold">
          Courses
        </h1>

        <div className="grid gap-6 md:grid-cols-3">

          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}

        </div>

      </div>
    </>
  );
}