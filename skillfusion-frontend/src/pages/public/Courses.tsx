import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, Filter, X, SlidersHorizontal } from "lucide-react";
import { getAllCourses, searchCourses } from "../../api/courseApi";
import { addToWishlist, getWishlist } from "../../api/studentApi";
import { Course } from "../../types/Course";
import { useAuth } from "../../context/AuthContext";
import Navbar from "../../components/Navbar";
import CourseCard from "../../components/CourseCard";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);

  const { isAuthenticated, user, role } = useAuth();

  // Filter states
  const [searchQuery, setSearchQuery] = useState(searchParams.get("query") || "");
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || ""
  );
  const [selectedMode, setSelectedMode] = useState(searchParams.get("mode") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [selectedCity, setSelectedCity] = useState(searchParams.get("city") || "");

  // Extract unique values for filters
  const categories = [...new Set(courses.map((c) => c.category).filter(Boolean))];
  const modes = [...new Set(courses.map((c) => c.mode).filter(Boolean))];
  const cities = [
    ...new Set(courses.map((c) => c.institute?.city).filter(Boolean)),
  ];

  useEffect(() => {
    fetchCourses();
    if (isAuthenticated && user?.email && role === "ROLE_STUDENT") {
      fetchWishlist();
    }
  }, [isAuthenticated, user]);

  useEffect(() => {
    applyFilters();
  }, [courses, searchQuery, selectedCategory, selectedMode, maxPrice, selectedCity]);

  const fetchCourses = async () => {
    setIsLoading(true);
    try {
      const response = await getAllCourses();
      setCourses(response.data);
    } catch (error) {
      console.error("Failed to fetch courses:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchWishlist = async () => {
    if (!user?.email) return;
    try {
      const response = await getWishlist(user.email);
      setWishlistIds(response.data.map((item: any) => item.course?.id || item.courseId));
    } catch (error) {
      console.error("Failed to fetch wishlist:", error);
    }
  };

  const applyFilters = () => {
    let filtered = [...courses];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (course) =>
          course.courseName?.toLowerCase().includes(query) ||
          course.description?.toLowerCase().includes(query) ||
          course.category?.toLowerCase().includes(query) ||
          course.institute?.name?.toLowerCase().includes(query)
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter((course) => course.category === selectedCategory);
    }

    if (selectedMode) {
      filtered = filtered.filter((course) => course.mode === selectedMode);
    }

    if (maxPrice) {
      filtered = filtered.filter((course) => course.fees <= parseInt(maxPrice));
    }

    if (selectedCity) {
      filtered = filtered.filter((course) => course.institute?.city === selectedCity);
    }

    setFilteredCourses(filtered);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.set("query", searchQuery);
    if (selectedCategory) params.set("category", selectedCategory);
    if (selectedMode) params.set("mode", selectedMode);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (selectedCity) params.set("city", selectedCity);
    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setSelectedMode("");
    setMaxPrice("");
    setSelectedCity("");
    setSearchParams(new URLSearchParams());
  };

  const handleWishlist = async (courseId: number) => {
    if (!isAuthenticated || !user?.email) {
      window.location.href = "/login";
      return;
    }

    try {
      await addToWishlist(courseId, user.email);
      if (wishlistIds.includes(courseId)) {
        setWishlistIds(wishlistIds.filter((id) => id !== courseId));
      } else {
        setWishlistIds([...wishlistIds, courseId]);
      }
    } catch (error) {
      console.error("Failed to update wishlist:", error);
    }
  };

  const hasActiveFilters =
    searchQuery || selectedCategory || selectedMode || maxPrice || selectedCity;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 mb-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Explore Courses</h1>
            <p className="mt-1 text-muted-foreground">
              {filteredCourses.length} course{filteredCourses.length !== 1 && "s"}{" "}
              available
            </p>
          </div>

          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden"
          >
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Filters
            {hasActiveFilters && (
              <span className="ml-2 flex items-center justify-center w-5 h-5 text-xs rounded-full bg-primary text-primary-foreground">
                !
              </span>
            )}
          </Button>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside
            className={`${
              showFilters ? "fixed inset-0 z-50 bg-background p-6" : "hidden"
            } md:block md:relative md:w-72 md:flex-shrink-0`}
          >
            <div className="md:sticky md:top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-foreground">Filters</h2>
                <div className="flex items-center gap-2">
                  {hasActiveFilters && (
                    <Button variant="ghost" size="sm" onClick={clearFilters}>
                      Clear all
                    </Button>
                  )}
                  <button
                    className="p-2 rounded-lg md:hidden hover:bg-secondary"
                    onClick={() => setShowFilters(false)}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <form onSubmit={handleSearch} className="space-y-6">
                <div className="relative">
                  <Search className="absolute w-4 h-4 left-3 top-3 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search courses..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <Select
                  label="Category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  options={[
                    { value: "", label: "All Categories" },
                    ...categories.map((cat) => ({ value: cat, label: cat })),
                  ]}
                />

                <Select
                  label="Mode"
                  value={selectedMode}
                  onChange={(e) => setSelectedMode(e.target.value)}
                  options={[
                    { value: "", label: "All Modes" },
                    ...modes.map((mode) => ({ value: mode, label: mode })),
                  ]}
                />

                <Input
                  label="Max Price"
                  type="number"
                  placeholder="Enter max price"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />

                <Select
                  label="City"
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  options={[
                    { value: "", label: "All Cities" },
                    ...cities.map((city) => ({ value: city!, label: city! })),
                  ]}
                />

                <Button type="submit" className="w-full">
                  Apply Filters
                </Button>
              </form>
            </div>
          </aside>

          {/* Course Grid */}
          <main className="flex-1">
            {isLoading ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="h-72 rounded-xl bg-secondary animate-pulse"
                  />
                ))}
              </div>
            ) : filteredCourses.length === 0 ? (
              <div className="py-16 text-center">
                <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-secondary">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  No courses found
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Try adjusting your filters or search query
                </p>
                {hasActiveFilters && (
                  <Button variant="outline" className="mt-4" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                )}
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    onWishlist={
                      role === "ROLE_STUDENT"
                        ? () => handleWishlist(course.id)
                        : undefined
                    }
                    isWishlisted={wishlistIds.includes(course.id)}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
