import { useEffect, useState } from "react";
import { MessageSquare, Calendar, User, BookOpen } from "lucide-react";
import { getInstituteInquiries, getInstituteByAdminId } from "../../api/instituteAdminApi";
import { useAuth } from "../../context/AuthContext";
import InstituteLayout from "../../components/layouts/InstituteLayout";
import { Card, CardContent } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";

interface Inquiry {
  id: number;
  message: string;
  createdAt: string;
  student: {
    id: number;
    name: string;
    email: string;
  };
  course: {
    id: number;
    courseName: string;
    category: string;
  };
}

export default function InstituteInquiries() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user?.id) {
      fetchInquiries();
    }
  }, [user]);

  const fetchInquiries = async () => {
    setIsLoading(true);
    try {
      const instRes = await getInstituteByAdminId(user!.id);
      const response = await getInstituteInquiries(instRes.data.id);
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
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <InstituteLayout title="Student Inquiries">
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
              Student inquiries about your courses will appear here
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inquiry) => (
            <Card key={inquiry.id}>
              <CardContent className="p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                        <User className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {inquiry.student?.name || "Student"}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {inquiry.student?.email}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium text-foreground">
                        {inquiry.course?.courseName}
                      </span>
                      <Badge variant="secondary">{inquiry.course?.category}</Badge>
                    </div>

                    <div className="p-3 rounded-lg bg-secondary/50">
                      <p className="text-sm text-muted-foreground">
                        {inquiry.message}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground sm:flex-col sm:items-end">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDate(inquiry.createdAt)}</span>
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
