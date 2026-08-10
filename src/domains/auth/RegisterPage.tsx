import { Navigate, Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "../shared/store/AuthContext";
import { Logo } from "../shared/components/ui/Logo";
import { TextField } from "../shared/components/ui/TextField";
import { CheckboxField } from "../shared/components/ui/CheckboxField";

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
    <div className="flex min-h-screen items-center justify-center bg-bg px-4 py-12">
      <div className="w-full max-w-sm rounded-b-card border border-t-2 border-line border-t-accent bg-surface px-6 pb-7 pt-6 shadow-lacquer">
        <div className="flex flex-col items-center gap-3">
          <Logo withWordmark={false} size="lg" />
          <p className="text-eyebrow uppercase text-accent">Members</p>
          <h1 className="font-display text-display-md text-fg">
            Create account
          </h1>
          <p className="text-center text-body-sm text-muted">
            Start tracking your clients, lent money, and analytics in one
            platform.
          </p>
        </div>

        {errors.root && (
          <p
            role="alert"
            className="mt-6 rounded-card border border-danger bg-danger/10 px-3.5 py-2.5 text-body-sm text-danger"
          >
            {errors.root.message}
          </p>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mt-6 flex flex-col gap-5"
        >
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            error={errors.email?.message}
            {...register("email")}
          />

          <TextField
            label="Password"
            type="password"
            autoComplete="new-password"
            error={errors.password?.message}
            {...register("password")}
          />

          <TextField
            label="Confirm password"
            type="password"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />

          <CheckboxField
            label="Keep me signed in for 30 days"
            {...register("remember")}
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-12 w-full items-center justify-center rounded-card bg-accent px-7 text-button uppercase text-accent-fg outline-none transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Creating account…" : "Create account"}
          </button>
        </form>

        <p className="mt-7 border-t border-line pt-5 text-center text-caption text-muted/70">
          Already have an account?{" "}
          <Link
            to="/sign-up"
            className="rounded-card text-accent outline-none transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
