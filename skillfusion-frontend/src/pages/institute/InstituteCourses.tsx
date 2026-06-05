import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Plus, Clock, IndianRupee, Award } from "lucide-react";
import { getCoursesByInstitute } from "../../api/courseApi";
import { getInstituteByAdminId } from "../../api/instituteAdminApi";
import { Course } from "../../types/Course";
import { useAuth } from "../../context/AuthContext";
import InstituteLayout from "../../components/layouts/InstituteLayout";
import { Card, CardContent } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";

export default function InstituteCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user?.id) {
      fetchInstituteCourses();
    }
  }, [user]);

  const fetchInstituteCourses = async () => {
    setIsLoading(true);
    try {
      const instRes = await getInstituteByAdminId(user!.id);
      const coursesRes = await getCoursesByInstitute(instRes.data.id);
      setCourses(coursesRes.data);
    } catch (error) {
      console.error("Failed to fetch courses:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <InstituteLayout title="My Courses">
      {isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="h-48 rounded-xl bg-secondary animate-pulse"
            />
          ))}
        </div>
      ) : courses.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-primary/10">
              <BookOpen className="w-8 h-8 text-primary" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-foreground">
              No courses yet
            </h3>
            <p className="mt-2 text-muted-foreground">
              Contact the admin to add courses to your institute
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <Card key={course.id} className="overflow-hidden">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Badge
                    variant={
                      course.mode?.toLowerCase() === "online"
                        ? "success"
                        : "warning"
                    }
                  >
                    {course.mode}
                  </Badge>
                  {course.certificateAvailable && (
                    <Badge variant="outline" className="gap-1">
                      <Award className="w-3 h-3" />
                      Certificate
                    </Badge>
                  )}
                </div>

                <Link to={`/courses/${course.id}`}>
                  <h3 className="text-lg font-semibold text-foreground hover:text-primary line-clamp-2">
                    {course.courseName}
                  </h3>
                </Link>

                <p className="mt-1 text-sm text-primary font-medium">
                  {course.category}
                </p>

                <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                  {course.description}
                </p>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1 text-sm font-semibold text-foreground">
                    <IndianRupee className="w-4 h-4" />
                    {course.fees?.toLocaleString()}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </InstituteLayout>
  );
}
