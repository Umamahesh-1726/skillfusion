import { Link } from "react-router-dom";
import {
  Clock,
  IndianRupee,
  MapPin,
  Monitor,
  Award,
  Building2,
  Heart,
} from "lucide-react";
import { Course } from "../types/Course";
import { Card, CardContent } from "./ui/Card";
import Badge from "./ui/Badge";

interface Props {
  course: Course;
  onWishlist?: () => void;
  isWishlisted?: boolean;
}

export default function CourseCard({ course, onWishlist, isWishlisted }: Props) {
  const getModeColor = (mode: string) => {
    switch (mode?.toLowerCase()) {
      case "online":
        return "success";
      case "offline":
        return "warning";
      case "hybrid":
        return "default";
      default:
        return "secondary";
    }
  };

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg hover:border-primary/20">
      <CardContent className="p-0">
        {/* Course Header */}
        <div className="relative p-5 pb-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant={getModeColor(course.mode)}>{course.mode}</Badge>
                {course.certificateAvailable && (
                  <Badge variant="outline" className="gap-1">
                    <Award className="w-3 h-3" />
                    Certificate
                  </Badge>
                )}
              </div>
              <Link to={`/courses/${course.id}`}>
                <h3 className="text-lg font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                  {course.courseName}
                </h3>
              </Link>
              <p className="mt-1 text-sm text-primary font-medium">
                {course.category}
              </p>
            </div>
            {onWishlist && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  onWishlist();
                }}
                className={`p-2 rounded-full transition-colors ${
                  isWishlisted
                    ? "bg-destructive/10 text-destructive"
                    : "bg-secondary text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                }`}
              >
                <Heart
                  className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`}
                />
              </button>
            )}
          </div>

          <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
            {course.description}
          </p>
        </div>

        {/* Course Details */}
        <div className="px-5 py-4 border-t border-border bg-secondary/30">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <IndianRupee className="w-4 h-4" />
              <span>{course.fees?.toLocaleString()}</span>
            </div>
          </div>

          {course.institute && (
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
                <Building2 className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {course.institute.name}
                </p>
                {course.institute.city && (
                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    {course.institute.city}
                    {course.institute.state && `, ${course.institute.state}`}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
