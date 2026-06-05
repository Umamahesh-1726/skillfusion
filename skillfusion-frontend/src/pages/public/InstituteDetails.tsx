import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  Globe,
  Building2,
  BookOpen,
} from "lucide-react";
import { getInstituteById } from "../../api/instituteApi";
import { getCoursesByInstitute } from "../../api/courseApi";
import { Institute } from "../../types/Institute";
import { Course } from "../../types/Course";
import Navbar from "../../components/Navbar";
import CourseCard from "../../components/CourseCard";
import Button from "../../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";

export default function InstituteDetails() {
  const { id } = useParams<{ id: string }>();
  const [institute, setInstitute] = useState<Institute | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchInstitute();
      fetchCourses();
    }
  }, [id]);

  const fetchInstitute = async () => {
    setIsLoading(true);
    try {
      const response = await getInstituteById(parseInt(id!));
      setInstitute(response.data);
    } catch (error) {
      console.error("Failed to fetch institute:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCourses = async () => {
    try {
      const response = await getCoursesByInstitute(parseInt(id!));
      setCourses(response.data);
    } catch (error) {
      console.error("Failed to fetch courses:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-8">
            <div className="h-48 bg-secondary rounded-xl" />
            <div className="h-32 bg-secondary rounded-xl" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-64 bg-secondary rounded-xl" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!institute) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="px-4 py-16 mx-auto max-w-7xl text-center">
          <h1 className="text-2xl font-bold text-foreground">
            Institute not found
          </h1>
          <Link to="/institutes">
            <Button variant="outline" className="mt-4">
              Back to Institutes
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <Link
          to="/institutes"
          className="inline-flex items-center gap-2 mb-6 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Institutes
        </Link>

        {/* Institute Header */}
        <div className="relative mb-8 overflow-hidden rounded-xl">
          {/* Cover Image */}
          <div className="h-48 bg-gradient-to-r from-primary/20 to-accent/20 sm:h-64">
            {institute.coverImageUrl && (
              <img
                src={institute.coverImageUrl}
                alt={institute.name}
                className="object-cover w-full h-full"
              />
            )}
          </div>

          {/* Institute Info */}
          <div className="relative p-6 bg-card border-x border-b border-border rounded-b-xl">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
              {/* Logo */}
              <div className="flex items-center justify-center w-24 h-24 -mt-16 rounded-xl bg-card border border-border shadow-lg">
                {institute.logoUrl ? (
                  <img
                    src={institute.logoUrl}
                    alt={institute.name}
                    className="object-cover w-full h-full rounded-xl"
                  />
                ) : (
                  <Building2 className="w-12 h-12 text-primary" />
                )}
              </div>

              <div className="flex-1">
                <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                  {institute.name}
                </h1>
                {(institute.city || institute.state) && (
                  <p className="flex items-center gap-1 mt-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {institute.address && `${institute.address}, `}
                    {institute.city}
                    {institute.state && `, ${institute.state}`}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            {institute.description && (
              <Card>
                <CardHeader>
                  <CardTitle>About</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {institute.description}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Courses */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-foreground">
                  Courses Offered
                </h2>
                <span className="text-sm text-muted-foreground">
                  {courses.length} course{courses.length !== 1 && "s"}
                </span>
              </div>

              {courses.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <BookOpen className="w-12 h-12 mx-auto text-muted-foreground" />
                    <p className="mt-4 text-muted-foreground">
                      No courses available yet
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2">
                  {courses.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar - Contact Info */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-base">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {institute.phone && (
                  <a
                    href={`tel:${institute.phone}`}
                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-secondary">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Phone</p>
                      <p className="font-medium text-foreground">
                        {institute.phone}
                      </p>
                    </div>
                  </a>
                )}

                {institute.email && (
                  <a
                    href={`mailto:${institute.email}`}
                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-secondary">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Email</p>
                      <p className="font-medium text-foreground">
                        {institute.email}
                      </p>
                    </div>
                  </a>
                )}

                {institute.website && (
                  <a
                    href={institute.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-secondary">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Website</p>
                      <p className="font-medium text-primary">Visit Website</p>
                    </div>
                  </a>
                )}

                {(institute.city || institute.state) && (
                  <div className="flex items-center gap-3 text-sm">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-secondary">
                      <MapPin className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Location</p>
                      <p className="font-medium text-foreground">
                        {institute.city}
                        {institute.state && `, ${institute.state}`}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
