import { Link } from "react-router-dom";
import {
  GraduationCap,
  Search,
  Building2,
  Users,
  BookOpen,
  Award,
  ArrowRight,
  Star,
  CheckCircle,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import Button from "../../components/ui/Button";
import { Card, CardContent } from "../../components/ui/Card";

export default function Home() {
  const features = [
    {
      icon: Search,
      title: "Smart Search",
      description: "Find the perfect course with advanced filters for category, price, mode, and location.",
    },
    {
      icon: Building2,
      title: "Verified Institutes",
      description: "Browse through verified institutes with genuine reviews and ratings.",
    },
    {
      icon: BookOpen,
      title: "Diverse Courses",
      description: "Explore courses across various categories from technology to arts.",
    },
    {
      icon: Award,
      title: "Certifications",
      description: "Get certified upon completion with industry-recognized credentials.",
    },
  ];

  const stats = [
    { value: "500+", label: "Courses" },
    { value: "100+", label: "Institutes" },
    { value: "10K+", label: "Students" },
    { value: "95%", label: "Satisfaction" },
  ];

  const categories = [
    { name: "Programming", count: 120, color: "bg-blue-500" },
    { name: "Data Science", count: 85, color: "bg-purple-500" },
    { name: "Design", count: 64, color: "bg-pink-500" },
    { name: "Marketing", count: 48, color: "bg-orange-500" },
    { name: "Business", count: 72, color: "bg-green-500" },
    { name: "Photography", count: 36, color: "bg-yellow-500" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="relative px-4 py-20 mx-auto max-w-7xl sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary">
              <Star className="w-4 h-4" />
              Trusted by 10,000+ students
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              Discover Your Path to{" "}
              <span className="text-primary">Professional Growth</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty">
              Explore top-rated courses from verified institutes. Compare programs,
              read reviews, and find the perfect fit for your career goals with SkillFusion.
            </p>
            <div className="flex flex-col gap-4 mt-8 sm:flex-row">
              <Link to="/courses">
                <Button size="lg" className="w-full sm:w-auto">
                  Explore Courses
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Join as Institute
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mt-16 sm:grid-cols-4 lg:gap-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-6 text-center rounded-xl bg-card border border-border"
              >
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground">
              Why Choose SkillFusion?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Everything you need to make informed decisions about your education
            </p>
          </div>

          <div className="grid gap-6 mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="transition-shadow hover:shadow-md">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground">
                Browse by Category
              </h2>
              <p className="mt-2 text-muted-foreground">
                Find courses in your area of interest
              </p>
            </div>
            <Link to="/courses" className="hidden sm:block">
              <Button variant="outline">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/courses?category=${encodeURIComponent(category.name)}`}
                className="group"
              >
                <Card className="transition-all hover:shadow-md hover:border-primary/20">
                  <CardContent className="flex items-center gap-4 py-4">
                    <div className={`w-2 h-12 rounded-full ${category.color}`} />
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {category.count} courses
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link to="/courses">
              <Button variant="outline">
                View All Categories
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-secondary/30">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground">How It Works</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Start your learning journey in three simple steps
            </p>
          </div>

          <div className="grid gap-8 mt-12 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Search & Compare",
                description:
                  "Browse courses and compare institutes based on ratings, fees, and features.",
              },
              {
                step: "02",
                title: "Send Inquiry",
                description:
                  "Connect directly with institutes and get answers to your questions.",
              },
              {
                step: "03",
                title: "Enroll & Learn",
                description:
                  "Choose the best fit, enroll, and start your learning journey.",
              },
            ].map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 text-2xl font-bold rounded-full bg-primary text-primary-foreground">
                  {item.step}
                </div>
                <h3 className="mt-6 text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-primary p-8 sm:p-12">
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/80" />
            <div className="relative flex flex-col items-center text-center lg:flex-row lg:text-left lg:justify-between">
              <div className="max-w-xl">
                <h2 className="text-2xl font-bold text-primary-foreground sm:text-3xl">
                  Ready to Start Learning?
                </h2>
                <p className="mt-4 text-primary-foreground/80">
                  Join thousands of students who have found their perfect course through SkillFusion.
                </p>
              </div>
              <div className="flex gap-4 mt-8 lg:mt-0">
                <Link to="/register">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="bg-white text-primary hover:bg-white/90"
                  >
                    Get Started Free
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
                <GraduationCap className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-foreground">SkillFusion</span>
            </div>
            <p className="text-sm text-muted-foreground">
              2024 SkillFusion. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
