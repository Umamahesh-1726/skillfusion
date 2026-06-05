import { Course } from "../types/Course";

interface Props {
  course: Course;
}

export default function CourseCard({ course }: Props) {
  return (
    <div className="p-5 bg-white shadow-md rounded-xl">

      <h2 className="mb-2 text-xl font-bold">
        {course.courseName}
      </h2>

      <p className="mb-2 text-blue-600">
        {course.category}
      </p>

      <p className="mb-4 text-gray-600">
        {course.description}
      </p>

      <div className="space-y-1">

        <p>
          <strong>Duration:</strong>{" "}
          {course.duration}
        </p>

        <p>
          <strong>Fees:</strong> ₹
          {course.fees}
        </p>

        <p>
          <strong>Mode:</strong>{" "}
          {course.mode}
        </p>

      </div>
    </div>
  );
}