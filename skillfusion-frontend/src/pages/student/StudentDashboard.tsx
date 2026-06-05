import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, MessageSquare, BookOpen, ArrowRight } from "lucide-react";
import { getStudentDashboard, getWishlist, getInquiries } from "../../api/studentApi";
import { useAuth } from "../../context/AuthContext";
import StudentLayout from "../../components/layouts/StudentLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";
import Button from "../../components/ui/Button";

export default function StudentDashboard() {
  const [stats, setStats] = useState({
    enrolledCourses: 0,
    totalInquiries: 0,
    wishlistCount: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const [dashboardRes, wishlistRes, inquiriesRes] = await Promise.all([
        getStudentDashboard().catch(() => ({ data: {} })),
        user?.email ? getWishlist(user.email).catch(() => ({ data: [] })) : { data: [] },
        user?.email ? getInquiries(user.email).catch(() => ({ data: [] })) : { data: [] },
      ]);

      setStats({
        enrolledCourses: dashboardRes.data?.enrolledCourses || 0,
        wishlistCount: wishlistRes.data?.length || 0,
        totalInquiries: inquiriesRes.data?.length || 0,
      });
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = [
    {
      title: "Wishlist Items",
      value: stats.wishlistCount,
      icon: Heart,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      link: "/student/wishlist",
    },
    {
      title: "Total Inquiries",
      value: stats.totalInquiries,
      icon: MessageSquare,
      color: "text-primary",
      bgColor: "bg-primary/10",
      link: "/student/inquiries",
    },
    {
      title: "Courses Viewed",
      value: stats.enrolledCourses,
      icon: BookOpen,
      color: "text-accent",
      bgColor: "bg-accent/10",
      link: "/courses",
    },
  ];

  return (
    <StudentLayout title="Dashboard">
      {/* Welcome Section */}
      <Card className="mb-8 bg-gradient-to-r from-primary/10 to-accent/10 border-0">
        <CardContent className="py-8">
          <h2 className="text-2xl font-bold text-foreground">
            Welcome back, {user?.email?.split("@")[0] || "Student"}!
          </h2>
          <p className="mt-2 text-muted-foreground">
            Continue exploring courses and track your learning journey.
          </p>
          <Link to="/courses">
            <Button className="mt-4">
              Browse Courses
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-8">
        {statCards.map((stat) => (
          <Link key={stat.title} to={stat.link}>
            <Card className="h-full transition-all hover:shadow-md hover:border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="mt-2 text-3xl font-bold text-foreground">
                      {isLoading ? (
                        <span className="inline-block w-12 h-8 rounded bg-secondary animate-pulse" />
                      ) : (
                        stat.value
                      )}
                    </p>
                  </div>
                  <div
                    className={`flex items-center justify-center w-12 h-12 rounded-lg ${stat.bgColor}`}
                  >
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link to="/courses">
              <div className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-secondary/50 transition-colors">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Explore Courses</p>
                  <p className="text-sm text-muted-foreground">
                    Find your next course
                  </p>
                </div>
              </div>
            </Link>
            <Link to="/student/wishlist">
              <div className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-secondary/50 transition-colors">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-destructive/10">
                  <Heart className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <p className="font-medium text-foreground">View Wishlist</p>
                  <p className="text-sm text-muted-foreground">
                    Your saved courses
                  </p>
                </div>
              </div>
            </Link>
            <Link to="/institutes">
              <div className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-secondary/50 transition-colors">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent/10">
                  <MessageSquare className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Browse Institutes</p>
                  <p className="text-sm text-muted-foreground">
                    Discover top institutes
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </CardContent>
      </Card>
    </StudentLayout>
  );
}
