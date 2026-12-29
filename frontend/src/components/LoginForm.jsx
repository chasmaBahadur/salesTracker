import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import isEmail from "validator/es/lib/isEmail";

import Error from "./Error";

import { Navigate, useNavigate } from "react-router";
import { loginUser } from "../api/loginApi";
import { useAuth } from "../hooks/useAuth";

function LoginForm() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: user, isLoading } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: async (data) => {
      await queryClient.cancelQueries({ queryKey: ["authUser"] });
      if (data.user) {
        queryClient.setQueryData(["authUser"], data.user);
      } else {
        await queryClient.invalidateQueries({ queryKey: ["authUser"] });
      }
      navigate("/dashboard");
    },
  });

  if (!isLoading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="px-4 py-8">
      <form
        onSubmit={handleSubmit((credentials) =>
          loginMutation.mutate(credentials),
        )}
        noValidate
        className="mx-auto max-w-md space-y-5 rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm"
      >
        <header className="space-y-1 text-center">
          <h1 className="text-2xl font-bold">Sign in</h1>
          <p className="text-sm text-slate-600">
            Enter your email and password to continue.
          </p>
        </header>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            Email
          </label>

          <input
            id="email"
            type="email"
            {...register("email", {
              required: "Email is required",
              validate: (value) =>
                isEmail(value) || "Please enter a valid email address",
            })}
            placeholder="Admin Email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2"
          />

          {errors.email && (
            <div id="email-error">
              <Error message={errors.email.message} />
            </div>
          )}
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            type="password"
            {...register("password", { required: "Password is required" })}
            autoComplete="current-password"
            placeholder="Password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "password-error" : undefined}
            className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2"
          />
          {errors.password && (
            <div id="password-error">
              <Error message={errors.password.message} />
            </div>
          )}
        </div>

        {/* Display backend error message if login fails */}
        {loginMutation.isError && (
          <p style={{ color: "red" }}>
            {loginMutation.error.response?.data?.message || "Login failed"}
          </p>
        )}

        <button
          type="submit"
          disabled={loginMutation.isPending}
          className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 disabled:opacity-50"
        >
          {loginMutation.isPending ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default LoginForm;
