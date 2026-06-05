import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  IndianRupee,
  MapPin,
  Award,
  Building2,
  Globe,
  Phone,
  Mail,
  CheckCircle,
  BookOpen,
  Briefcase,
  Heart,
  MessageCircle,
  Star,
  Send,
} from "lucide-react";
import { getCourseById } from "../../api/courseApi";
import { addToWishlist, sendInquiry, submitReview } from "../../api/studentApi";
import { Course } from "../../types/Course";
import { useAuth } from "../../context/AuthContext";
import Navbar from "../../components/Navbar";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";

export default function CourseDetails() {
  const { id } = useParams<{ id: string }>();
  const [course, setCourse] = useState<Course | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState("");

  const { isAuthenticated, user, role } = useAuth();

  useEffect(() => {
    if (id) {
      fetchCourse();
    }
  }, [id]);

  const fetchCourse = async () => {
    setIsLoading(true);
    try {
      const response = await getCourseById(parseInt(id!));
      setCourse(response.data);
    } catch (error) {
      console.error("Failed to fetch course:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleWishlist = async () => {
    if (!isAuthenticated || !user?.email) {
      window.location.href = "/login";
      return;
    }

    try {
      await addToWishlist(course!.id, user.email);
      setIsWishlisted(!isWishlisted);
    } catch (error) {
      console.error("Failed to update wishlist:", error);
    }
  };

  const handleSendInquiry = async () => {
    if (!user?.email || !inquiryMessage.trim()) return;

    setIsSubmitting(true);
    try {
      await sendInquiry(course!.id, user.email, inquiryMessage);
      setSubmitSuccess("Inquiry sent successfully!");
      setInquiryMessage("");
      setTimeout(() => {
        setShowInquiryModal(false);
        setSubmitSuccess("");
      }, 2000);
    } catch (error) {
      console.error("Failed to send inquiry:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitReview = async () => {
    if (!user?.email || !reviewComment.trim()) return;

    setIsSubmitting(true);
    try {
      await submitReview(course!.id, user.email, {
        rating: reviewRating,
        comment: reviewComment,
      });
      setSubmitSuccess("Review submitted successfully!");
      setReviewComment("");
      setReviewRating(5);
      setTimeout(() => {
        setShowReviewModal(false);
        setSubmitSuccess("");
      }, 2000);
    } catch (error) {
      console.error("Failed to submit review:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-8">
            <div className="h-8 w-48 bg-secondary rounded" />
            <div className="h-64 bg-secondary rounded-xl" />
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-8">
                <div className="h-48 bg-secondary rounded-xl" />
                <div className="h-48 bg-secondary rounded-xl" />
              </div>
              <div className="h-96 bg-secondary rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="px-4 py-16 mx-auto max-w-7xl text-center">
          <h1 className="text-2xl font-bold text-foreground">Course not found</h1>
          <Link to="/courses">
            <Button variant="outline" className="mt-4">
              Back to Courses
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
          to="/courses"
          className="inline-flex items-center gap-2 mb-6 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Courses
        </Link>

        {/* Course Header */}
        <div className="mb-8 p-6 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-border">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <Badge variant={course.mode?.toLowerCase() === "online" ? "success" : "warning"}>
                  {course.mode}
                </Badge>
                <Badge variant="secondary">{course.category}</Badge>
                {course.certificateAvailable && (
                  <Badge variant="outline" className="gap-1">
                    <Award className="w-3 h-3" />
                    Certificate
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl font-bold text-foreground">{course.courseName}</h1>
              {course.institute && (
                <Link
                  to={`/institutes/${course.institute.id}`}
                  className="inline-flex items-center gap-2 mt-4 text-muted-foreground hover:text-primary"
                >
                  <Building2 className="w-4 h-4" />
                  <span className="font-medium">{course.institute.name}</span>
                  {course.institute.city && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {course.institute.city}
                    </span>
                  )}
                </Link>
              )}
            </div>

            <div className="flex flex-col gap-3 lg:items-end">
              <div className="text-3xl font-bold text-primary">
                <IndianRupee className="inline w-6 h-6" />
                {course.fees?.toLocaleString()}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{course.duration}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" />
                  About this Course
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {course.description || "No description available."}
                </p>
              </CardContent>
            </Card>

            {/* Syllabus */}
            {course.syllabus && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    Syllabus
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none text-muted-foreground">
                    {course.syllabus.split("\n").map((line, index) => (
                      <p key={index} className="flex items-start gap-2 mb-2">
                        <span className="w-1.5 h-1.5 mt-2 rounded-full bg-primary flex-shrink-0" />
                        {line}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Placement Support */}
            {course.placementSupport && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-primary" />
                    Placement Support
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{course.placementSupport}</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Action Card */}
            <Card className="sticky top-24">
              <CardContent className="p-6 space-y-4">
                {role === "ROLE_STUDENT" && (
                  <>
                    <Button
                      className="w-full"
                      onClick={() => setShowInquiryModal(true)}
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Send Inquiry
                    </Button>
                    <Button
                      variant={isWishlisted ? "destructive" : "outline"}
                      className="w-full"
                      onClick={handleWishlist}
                    >
                      <Heart
                        className={`w-4 h-4 mr-2 ${isWishlisted ? "fill-current" : ""}`}
                      />
                      {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full"
                      onClick={() => setShowReviewModal(true)}
                    >
                      <Star className="w-4 h-4 mr-2" />
                      Write a Review
                    </Button>
                  </>
                )}
                {!isAuthenticated && (
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-4">
                      Sign in to send inquiries and save courses
                    </p>
                    <Link to="/login">
                      <Button className="w-full">Sign In</Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Institute Info */}
            {course.institute && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Institute Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link
                    to={`/institutes/${course.institute.id}`}
                    className="block font-semibold text-foreground hover:text-primary"
                  >
                    {course.institute.name}
                  </Link>
                  {course.institute.city && (
                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {course.institute.city}
                      {course.institute.state && `, ${course.institute.state}`}
                    </p>
                  )}
                  {course.institute.phone && (
                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="w-4 h-4" />
                      {course.institute.phone}
                    </p>
                  )}
                  {course.institute.email && (
                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="w-4 h-4" />
                      {course.institute.email}
                    </p>
                  )}
                  {course.institute.website && (
                    <a
                      href={course.institute.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-primary hover:underline"
                    >
                      <Globe className="w-4 h-4" />
                      Visit Website
                    </a>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Inquiry Modal */}
      <Modal
        isOpen={showInquiryModal}
        onClose={() => setShowInquiryModal(false)}
        title="Send Inquiry"
        size="md"
      >
        <div className="p-6">
          {submitSuccess ? (
            <div className="text-center py-4">
              <CheckCircle className="w-12 h-12 mx-auto text-success" />
              <p className="mt-4 text-foreground font-medium">{submitSuccess}</p>
            </div>
          ) : (
            <>
              <p className="text-sm text-muted-foreground mb-4">
                Have questions about this course? Send an inquiry to the institute.
              </p>
              <textarea
                value={inquiryMessage}
                onChange={(e) => setInquiryMessage(e.target.value)}
                placeholder="Type your message here..."
                rows={4}
                className="w-full px-3 py-2.5 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
              <div className="flex justify-end gap-3 mt-4">
                <Button variant="outline" onClick={() => setShowInquiryModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSendInquiry} isLoading={isSubmitting}>
                  <Send className="w-4 h-4 mr-2" />
                  Send Inquiry
                </Button>
              </div>
            </>
          )}
        </div>
      </Modal>

      {/* Review Modal */}
      <Modal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        title="Write a Review"
        size="md"
      >
        <div className="p-6">
          {submitSuccess ? (
            <div className="text-center py-4">
              <CheckCircle className="w-12 h-12 mx-auto text-success" />
              <p className="mt-4 text-foreground font-medium">{submitSuccess}</p>
            </div>
          ) : (
            <>
              <div className="mb-4">
                <label className="block mb-2 text-sm font-medium text-foreground">
                  Rating
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setReviewRating(star)}
                      className="p-1"
                    >
                      <Star
                        className={`w-8 h-8 transition-colors ${
                          star <= reviewRating
                            ? "text-warning fill-warning"
                            : "text-muted-foreground"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-foreground">
                  Your Review
                </label>
                <textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share your experience with this course..."
                  rows={4}
                  className="w-full px-3 py-2.5 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
              </div>
              <div className="flex justify-end gap-3 mt-4">
                <Button variant="outline" onClick={() => setShowReviewModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSubmitReview} isLoading={isSubmitting}>
                  Submit Review
                </Button>
              </div>
            </>
          )}
        </div>
      </Modal>
    </div>
  );
}
