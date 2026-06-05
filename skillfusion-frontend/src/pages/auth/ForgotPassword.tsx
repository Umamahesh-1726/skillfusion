import { useState } from "react";
import { Link } from "react-router-dom";
import { GraduationCap, ArrowLeft, Check, Mail } from "lucide-react";
import api from "../../api/axios";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      await api.post(`/auth/forgot-password?email=${encodeURIComponent(email)}`);
      setSuccess(true);
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Failed to send reset email. Please try again."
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
            <Mail className="w-8 h-8 text-success" />
          </div>
          <h1 className="mt-6 text-2xl font-bold text-foreground">
            Check your email
          </h1>
          <p className="mt-4 text-muted-foreground">
            {"We've sent a password reset link to "}
            <span className="font-medium text-foreground">{email}</span>
            {". Please check your inbox and follow the instructions."}
          </p>
          <Link to="/login">
            <Button variant="outline" className="mt-8">
              Back to Sign In
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-md">
        <Link
          to="/login"
          className="inline-flex items-center gap-2 mb-8 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Sign In
        </Link>

        <div className="flex items-center gap-2 mb-8">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
            <GraduationCap className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold text-foreground">SkillFusion</span>
        </div>

        <h1 className="text-2xl font-bold text-foreground">Forgot password?</h1>
        <p className="mt-2 text-muted-foreground">
          {"No worries, we'll send you reset instructions."}
        </p>

        {error && (
          <div className="p-3 mt-6 text-sm text-destructive bg-destructive/10 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Input
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
            Reset Password
          </Button>
        </form>
      </div>
    </div>
  );
}
