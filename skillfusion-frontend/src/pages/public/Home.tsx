import Navbar from "../../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-slate-100">

        <div className="px-6 py-20 mx-auto max-w-7xl">

          <h1 className="mb-6 text-5xl font-bold">
            Find Your Dream Course
          </h1>

          <p className="mb-8 text-xl text-gray-600">
            Explore institutes, compare courses,
            and grow your skills with SkillFusion.
          </p>

          <button
            className="px-6 py-3 text-white bg-blue-600 rounded-lg"
          >
            Explore Courses
          </button>

        </div>
      </section>
    </>
  );
}