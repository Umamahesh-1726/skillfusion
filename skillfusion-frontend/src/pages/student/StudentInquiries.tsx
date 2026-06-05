import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MessageSquare, Calendar, Building2 } from "lucide-react";
import { getInquiries } from "../../api/studentApi";
import { useAuth } from "../../context/AuthContext";
import StudentLayout from "../../components/layouts/StudentLayout";
import { Card, CardContent } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";

interface Inquiry {
  id: number;
  message: string;
  createdAt: string;
  course: {
    id: number;
    courseName: string;
    category: string;
    institute: {
      id: number;
      name: string;
    };
  };
}

export default function StudentInquiries() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user?.email) {
      fetchInquiries();
    }
  }, [user]);

  const fetchInquiries = async () => {
    setIsLoading(true);
    try {
      const response = await getInquiries(user!.email);
      setInquiries(response.data);
    } catch (error) {
      console.error("Failed to fetch inquiries:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <StudentLayout title="My Inquiries">
      {isLoading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="h-32 rounded-xl bg-secondary animate-pulse"
            />
          ))}
        </div>
      ) : inquiries.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-primary/10">
              <MessageSquare className="w-8 h-8 text-primary" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-foreground">
              No inquiries yet
            </h3>
            <p className="mt-2 text-muted-foreground">
              Send inquiries to institutes about courses you are interested in
            </p>
            <Link to="/courses">
              <Button className="mt-4">Browse Courses</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inquiry) => (
            <Card key={inquiry.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="flex flex-col sm:flex-row">
                  {/* Course Info */}
                  <div className="flex-1 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          to={`/courses/${inquiry.course?.id}`}
                          className="text-lg font-semibold text-foreground hover:text-primary"
                        >
                          {inquiry.course?.courseName || "Course"}
                        </Link>
                        <Badge variant="secondary" className="ml-2">
                          {inquiry.course?.category || "General"}
                        </Badge>
                      </div>
                    </div>

                    {inquiry.course?.institute && (
                      <p className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                        <Building2 className="w-4 h-4" />
                        {inquiry.course.institute.name}
                      </p>
                    )}

                    <div className="mt-4 p-3 rounded-lg bg-secondary/50">
                      <p className="text-sm text-muted-foreground italic">
                        {`"${inquiry.message}"`}
                      </p>
                    </div>

                    <p className="flex items-center gap-2 mt-4 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      Sent on {formatDate(inquiry.createdAt)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </StudentLayout>
  );
}
