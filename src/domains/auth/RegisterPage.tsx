import { Navigate, Link, useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertCircle } from "lucide-react";
import { useAuth } from "../shared/store/AuthContext";
import { Logo } from "../shared/components/ui/Logo";
import { PhotoBackdrop } from "../shared/components/ui/PhotoBackdrop";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../shared/components/ui/card";
import { Alert, AlertDescription } from "../shared/components/ui/alert";
import { Button } from "../shared/components/ui/button";
import { Checkbox } from "../shared/components/ui/checkbox";
import { Input } from "../shared/components/ui/input";
import { Label } from "../shared/components/ui/label";

const registerSchema = z
  .object({
    email: z.email({ error: "Enter a valid email address." }),
    password: z
      .string()
      .min(8, { error: "Password must be at least 8 characters." }),
    confirmPassword: z.string(),
    remember: z.boolean(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    error: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type RegisterValues = z.infer<typeof registerSchema>;

export function RegisterPage() {
  const { user, signUp } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      remember: false,
    },
  });

  if (user) return <Navigate to="/dashboard" replace />;

  async function onSubmit(values: RegisterValues) {
    const { error } = await signUp(
      values.email,
      values.password,
      values.remember,
    );
    if (error) {
      setError("root", { message: error });
      return;
    }
    navigate("/dashboard");
  }

  return (
    <div className="grid min-h-screen bg-bg lg:grid-cols-2">
      <div className="flex flex-col items-center justify-center gap-8 px-4 py-16">
        <Logo size="lg" />

        <Card className="w-full max-w-108 border-t-2 border-t-accent">
          <CardHeader className="gap-3">
            <p className="text-eyebrow uppercase text-accent">Members</p>
            <CardTitle>Create account</CardTitle>
            <CardDescription className="max-w-[34ch]">
              Start tracking your clients, lent money, and analytics in one
              platform.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-7">
            {errors.root && (
              <Alert variant="destructive" className="mb-7">
                <AlertCircle />
                <AlertDescription>{errors.root.message}</AlertDescription>
              </Alert>
            )}

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  {...register("email")}
                />
                {errors.email && (
                  <p id="email-error" className="text-caption text-danger">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  aria-invalid={!!errors.password}
                  aria-describedby={
                    errors.password ? "password-error" : undefined
                  }
                  {...register("password")}
                />
                {errors.password && (
                  <p id="password-error" className="text-caption text-danger">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="confirmPassword">Confirm password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  aria-invalid={!!errors.confirmPassword}
                  aria-describedby={
                    errors.confirmPassword ? "confirmPassword-error" : undefined
                  }
                  {...register("confirmPassword")}
                />
                {errors.confirmPassword && (
                  <p
                    id="confirmPassword-error"
                    className="text-caption text-danger"
                  >
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3">
                <Controller
                  name="remember"
                  control={control}
                  render={({ field }) => (
                    <Checkbox
                      id="remember"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      onBlur={field.onBlur}
                      ref={field.ref}
                    />
                  )}
                />
                <Label htmlFor="remember" className="font-normal text-muted">
                  Keep me signed in for 30 days
                </Label>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="mt-1 w-full"
              >
                {isSubmitting ? "Creating account…" : "Create account"}
              </Button>
            </form>
          </CardContent>

          <CardFooter className="justify-center border-t border-line pt-6">
            <p className="text-body-sm text-muted">
              Already have an account?{" "}
              <Link
                to="/sign-in"
                className="rounded-card font-semibold text-accent outline-none transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Sign in
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>

      <div className="relative hidden lg:block">
        <PhotoBackdrop variant="wipe" flip />
      </div>
    </div>
  );
}
