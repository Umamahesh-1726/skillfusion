import { useEffect, useState } from "react";
import { BookOpen, MessageSquare, Star, Users } from "lucide-react";
import { getInstituteDashboard } from "../../api/instituteAdminApi";
import InstituteLayout from "../../components/layouts/InstituteLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";

export default function InstituteDashboard() {
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalInquiries: 0,
    avgRating: 0,
    totalStudents: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const response = await getInstituteDashboard();
      setStats(response.data);
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = [
    {
      title: "Total Courses",
      value: stats.totalCourses,
      icon: BookOpen,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Total Inquiries",
      value: stats.totalInquiries,
      icon: MessageSquare,
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      title: "Average Rating",
      value: stats.avgRating?.toFixed(1) || "0.0",
      icon: Star,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Students Reached",
      value: stats.totalStudents,
      icon: Users,
      color: "text-success",
      bgColor: "bg-success/10",
    },
  ];

  return (
    <InstituteLayout title="Dashboard">
      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {statCards.map((stat) => (
          <Card key={stat.title}>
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
        ))}
      </div>

      {/* Info Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
              <div className="w-2 h-2 mt-2 rounded-full bg-primary" />
              <div>
                <p className="font-medium text-foreground">Add More Courses</p>
                <p className="text-sm text-muted-foreground">
                  List more courses to reach a wider audience
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
              <div className="w-2 h-2 mt-2 rounded-full bg-accent" />
              <div>
                <p className="font-medium text-foreground">Respond to Inquiries</p>
                <p className="text-sm text-muted-foreground">
                  Quick responses improve student satisfaction
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
              <div className="w-2 h-2 mt-2 rounded-full bg-warning" />
              <div>
                <p className="font-medium text-foreground">Complete Your Profile</p>
                <p className="text-sm text-muted-foreground">
                  A complete profile builds trust with students
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="w-12 h-12 mx-auto opacity-50" />
              <p className="mt-4">No recent activity</p>
              <p className="text-sm">
                Your recent inquiries and reviews will appear here
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </InstituteLayout>
  );
}
