import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="text-white bg-blue-600 shadow-md">
      <div className="flex items-center justify-between px-6 py-4 mx-auto max-w-7xl">

        <h1 className="text-2xl font-bold">
          SkillFusion
        </h1>

        <div className="space-x-6">
          <Link to="/">Home</Link>

          <Link to="/courses">
            Courses
          </Link>

          <Link to="/institutes">
            Institutes
          </Link>

          <Link to="/login">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}