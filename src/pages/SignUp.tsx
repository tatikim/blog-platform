import { useForm } from "react-hook-form";
import { registerUser } from "../services/authService";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../services/useAuth";
type SignUpFormData = {
  email: string;
  username: string;
  password: string;
  repeatPassword: string;
  agreement: boolean;
};

function SignUpForm() {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormData>();

  const onSubmit = async (data: SignUpFormData) => {
    try {
      const user = await registerUser(data);

      localStorage.setItem("token", user.token);

      navigate("/");
    } catch {
      setError("root.serverError", {
        type: "server",
        message:
          "Registration failed. Email or username may already exist.",
      });
    }
  };
  return (
    <div>
      <h2>Sign Up Form</h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-2.5"
      >
        <input
          type="email"
          placeholder="Email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Email is invalid",
            },
          })}
        />
        <input
          type="text"
          placeholder="Username"
          {...register("username", {
            required: "Username is required",
            minLength: {
              value: 3,
              message: "Minimum 3 characters",
            },
            maxLength: {
              value: 20,
              message: "Maximum 20 characters",
            },
          })}
        />

        {errors.username && (
          <span style={{ color: "red" }}>
            {errors.username.message}
          </span>
        )}
        <input
          type="password"
          placeholder="Password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Minimum 6 characters",
            },
            maxLength: {
              value: 40,
              message: "Maximum 40 characters",
            },
          })}
        />
        {errors.password && (
          <span style={{ color: "red" }}>
            {errors.password.message}
          </span>
        )}
        <input
          type="password"
          placeholder="Repeat Password"
          {...register("repeatPassword", {
            required: "Please repeat your password",
            validate: (value) =>
              value === watch("password") ||
              "Passwords do not match",
          })}
        />
        <div>
          <label>
            <input
              type="checkbox"
              {...register("agreement", {
                required:
                  "You must agree to the processing of personal data",
              })}
            />
            I agree to the processing of personal data
          </label>

          {errors.agreement && (
            <span style={{ color: "red" }}>
              {errors.agreement.message}
            </span>
          )}
        </div>
        {errors.repeatPassword && (
          <span style={{ color: "red" }}>
            {errors.repeatPassword.message}
          </span>
        )}
        {errors.email && (
          <span style={{ color: "red" }}>
            {errors.email.message}
          </span>
        )}
        {errors.root?.serverError && (
          <span style={{ color: "red" }}>
            {errors.root.serverError.message}
          </span>
        )}
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing Up..." : "Sign Up"}
        </button>
      </form>
    </div>
  );
}

export default SignUpForm;
