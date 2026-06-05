import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Trash2 } from "lucide-react";
import { getWishlist, addToWishlist } from "../../api/studentApi";
import { useAuth } from "../../context/AuthContext";
import StudentLayout from "../../components/layouts/StudentLayout";
import CourseCard from "../../components/CourseCard";
import { Card, CardContent } from "../../components/ui/Card";
import Button from "../../components/ui/Button";

interface WishlistItem {
  id: number;
  course: {
    id: number;
    courseName: string;
    category: string;
    description: string;
    duration: string;
    fees: number;
    mode: string;
    certificateAvailable: boolean;
    institute: {
      id: number;
      name: string;
      city: string;
      state: string;
    };
  };
}

export default function StudentWishlist() {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user?.email) {
      fetchWishlist();
    }
  }, [user]);

  const fetchWishlist = async () => {
    setIsLoading(true);
    try {
      const response = await getWishlist(user!.email);
      setWishlist(response.data);
    } catch (error) {
      console.error("Failed to fetch wishlist:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemove = async (courseId: number) => {
    if (!user?.email) return;
    try {
      await addToWishlist(courseId, user.email);
      setWishlist(wishlist.filter((item) => item.course.id !== courseId));
    } catch (error) {
      console.error("Failed to remove from wishlist:", error);
    }
  };

  return (
    <StudentLayout title="My Wishlist">
      {isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="h-64 rounded-xl bg-secondary animate-pulse"
            />
          ))}
        </div>
      ) : wishlist.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-destructive/10">
              <Heart className="w-8 h-8 text-destructive" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-foreground">
              Your wishlist is empty
            </h3>
            <p className="mt-2 text-muted-foreground">
              Start exploring courses and save your favorites here
            </p>
            <Link to="/courses">
              <Button className="mt-4">Browse Courses</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {wishlist.map((item) => (
            <CourseCard
              key={item.id}
              course={item.course as any}
              onWishlist={() => handleRemove(item.course.id)}
              isWishlisted={true}
            />
          ))}
        </div>
      )}
    </StudentLayout>
  );
}
