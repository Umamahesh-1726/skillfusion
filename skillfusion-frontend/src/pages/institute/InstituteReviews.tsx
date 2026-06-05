import { useEffect, useState } from "react";
import { Star, User, BookOpen, Calendar } from "lucide-react";
import { getInstituteReviews, getInstituteByAdminId } from "../../api/instituteAdminApi";
import { useAuth } from "../../context/AuthContext";
import InstituteLayout from "../../components/layouts/InstituteLayout";
import { Card, CardContent } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";

interface Review {
  id: number;
  rating: number;
  comment: string;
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

export default function InstituteReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user?.id) {
      fetchReviews();
    }
  }, [user]);

  const fetchReviews = async () => {
    setIsLoading(true);
    try {
      const instRes = await getInstituteByAdminId(user!.id);
      const response = await getInstituteReviews(instRes.data.id);
      setReviews(response.data);
    } catch (error) {
      console.error("Failed to fetch reviews:", error);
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

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating
                ? "text-warning fill-warning"
                : "text-muted-foreground"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <InstituteLayout title="Student Reviews">
      {isLoading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="h-32 rounded-xl bg-secondary animate-pulse"
            />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-warning/10">
              <Star className="w-8 h-8 text-warning" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-foreground">
              No reviews yet
            </h3>
            <p className="mt-2 text-muted-foreground">
              Student reviews for your courses will appear here
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <Card key={review.id}>
              <CardContent className="p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-warning/10">
                        <User className="w-5 h-5 text-warning" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {review.student?.name || "Student"}
                        </p>
                        {renderStars(review.rating)}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium text-foreground">
                        {review.course?.courseName}
                      </span>
                      <Badge variant="secondary">{review.course?.category}</Badge>
                    </div>

                    <p className="text-sm text-muted-foreground italic">
                      {`"${review.comment}"`}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDate(review.createdAt)}</span>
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
