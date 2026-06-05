import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { GraduationCap, Eye, EyeOff, ArrowLeft, Check } from "lucide-react";
import { registerStudent, registerInstitute } from "../../api/authApi";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";

export default function Register() {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get("type") || "student";
  const [userType, setUserType] = useState<"student" | "institute">(
    initialType as "student" | "institute"
  );

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Student form fields
  const [studentForm, setStudentForm] = useState({
    name: "",
    email: "",
    mobileNumber: "",
    password: "",
  });

  // Institute form fields
  const [instituteForm, setInstituteForm] = useState({
    instituteName: "",
    ownerName: "",
    email: "",
    mobileNumber: "",
    password: "",
    address: "",
    city: "",
    state: "",
    website: "",
  });

  const navigate = useNavigate();

  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      await registerStudent(studentForm);
      setSuccess(true);
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleInstituteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      await registerInstitute(instituteForm);
      setSuccess(true);
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-success/10">
            <Check className="w-8 h-8 text-success" />
          </div>
          <h1 className="mt-6 text-2xl font-bold text-foreground">
            Registration Successful!
          </h1>
          <p className="mt-4 text-muted-foreground">
            {userType === "student"
              ? "Please check your email to verify your account before signing in."
              : "Your institute registration is being reviewed. We will notify you once approved."}
          </p>
          <Link to="/login">
            <Button className="mt-8">Go to Sign In</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      {/* Left Panel - Decorative */}
      <div className="hidden w-1/2 bg-primary lg:flex lg:flex-col lg:justify-between p-12">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/20">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">SkillFusion</span>
          </Link>
        </div>
        <div className="max-w-md">
          <h2 className="text-4xl font-bold text-white text-balance">
            {userType === "student"
              ? "Start Your Learning Journey Today"
              : "Partner with SkillFusion"}
          </h2>
          <p className="mt-4 text-lg text-white/80">
            {userType === "student"
              ? "Create an account to explore courses, save favorites, and connect with top institutes."
              : "List your courses, reach thousands of students, and grow your institute with us."}
          </p>
        </div>
        <div className="text-sm text-white/60">
          2024 SkillFusion. All rights reserved.
        </div>
      </div>

      {/* Right Panel - Registration Form */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 lg:px-12 overflow-y-auto">
        <div className="mx-auto w-full max-w-md">
          <Link
            to="/"
            className="inline-flex items-center gap-2 mb-8 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          {/* Mobile Logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
              <GraduationCap className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">SkillFusion</span>
          </div>

          <h1 className="text-2xl font-bold text-foreground">Create an account</h1>
          <p className="mt-2 text-muted-foreground">
            Get started with SkillFusion today
          </p>

          {/* User Type Toggle */}
          <div className="flex p-1 mt-8 rounded-lg bg-secondary">
            <button
              type="button"
              onClick={() => setUserType("student")}
              className={`flex-1 py-2 text-sm font-medium text-center rounded-md transition-colors ${
                userType === "student"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Student
            </button>
            <button
              type="button"
              onClick={() => setUserType("institute")}
              className={`flex-1 py-2 text-sm font-medium text-center rounded-md transition-colors ${
                userType === "institute"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Institute
            </button>
          </div>

          {error && (
            <div className="p-3 mt-6 text-sm text-destructive bg-destructive/10 rounded-lg">
              {error}
            </div>
          )}

          {/* Student Registration Form */}
          {userType === "student" && (
            <form onSubmit={handleStudentSubmit} className="mt-6 space-y-5">
              <Input
                label="Full Name"
                placeholder="Enter your full name"
                value={studentForm.name}
                onChange={(e) =>
                  setStudentForm({ ...studentForm, name: e.target.value })
                }
                required
              />

              <Input
                label="Email Address"
                type="email"
                placeholder="Enter your email"
                value={studentForm.email}
                onChange={(e) =>
                  setStudentForm({ ...studentForm, email: e.target.value })
                }
                required
              />

              <Input
                label="Mobile Number"
                type="tel"
                placeholder="Enter your mobile number"
                value={studentForm.mobileNumber}
                onChange={(e) =>
                  setStudentForm({ ...studentForm, mobileNumber: e.target.value })
                }
                required
              />

              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={studentForm.password}
                  onChange={(e) =>
                    setStudentForm({ ...studentForm, password: e.target.value })
                  }
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-9 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>

              <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
                Create Account
              </Button>
            </form>
          )}

          {/* Institute Registration Form */}
          {userType === "institute" && (
            <form onSubmit={handleInstituteSubmit} className="mt-6 space-y-5">
              <Input
                label="Institute Name"
                placeholder="Enter institute name"
                value={instituteForm.instituteName}
                onChange={(e) =>
                  setInstituteForm({ ...instituteForm, instituteName: e.target.value })
                }
                required
              />

              <Input
                label="Owner/Admin Name"
                placeholder="Enter owner name"
                value={instituteForm.ownerName}
                onChange={(e) =>
                  setInstituteForm({ ...instituteForm, ownerName: e.target.value })
                }
                required
              />

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="Enter email"
                  value={instituteForm.email}
                  onChange={(e) =>
                    setInstituteForm({ ...instituteForm, email: e.target.value })
                  }
                  required
                />
                <Input
                  label="Mobile Number"
                  type="tel"
                  placeholder="Enter mobile"
                  value={instituteForm.mobileNumber}
                  onChange={(e) =>
                    setInstituteForm({
                      ...instituteForm,
                      mobileNumber: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <Input
                label="Address"
                placeholder="Enter institute address"
                value={instituteForm.address}
                onChange={(e) =>
                  setInstituteForm({ ...instituteForm, address: e.target.value })
                }
                required
              />

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="City"
                  placeholder="Enter city"
                  value={instituteForm.city}
                  onChange={(e) =>
                    setInstituteForm({ ...instituteForm, city: e.target.value })
                  }
                  required
                />
                <Input
                  label="State"
                  placeholder="Enter state"
                  value={instituteForm.state}
                  onChange={(e) =>
                    setInstituteForm({ ...instituteForm, state: e.target.value })
                  }
                  required
                />
              </div>

              <Input
                label="Website (Optional)"
                type="url"
                placeholder="https://www.example.com"
                value={instituteForm.website}
                onChange={(e) =>
                  setInstituteForm({ ...instituteForm, website: e.target.value })
                }
              />

              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={instituteForm.password}
                  onChange={(e) =>
                    setInstituteForm({ ...instituteForm, password: e.target.value })
                  }
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-9 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>

              <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
                Register Institute
              </Button>
            </form>
          )}

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-primary hover:text-primary/80"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
