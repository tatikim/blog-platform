import { useForm, useWatch } from "react-hook-form";
import { registerUser } from "../services/authService";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../services/useAuth";
import "../styles/SignUp.css";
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
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormData>();
  const password = useWatch({
    control,
    name: "password",
  });
  const onSubmit = async (data: SignUpFormData) => {
    try {
      const user = await registerUser(data);

      localStorage.setItem("token", user.token);

      setUser(user);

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
        className="signup-form"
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

        {errors.email && (
          <span className="signup-error">
            {errors.email.message}
          </span>
        )}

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
          <span className="signup-error">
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
          <span className="signup-error">
            {errors.password.message}
          </span>
        )}

        <input
          type="password"
          placeholder="Repeat Password"
          {...register("repeatPassword", {
            required: "Please repeat your password",
            validate: (value) =>
              value === password ||
              "Passwords do not match",
          })}
        />

        {errors.repeatPassword && (
          <span className="signup-error">
            {errors.repeatPassword.message}
          </span>
        )}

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
            <span className="signup-error">
              {errors.agreement.message}
            </span>
          )}
        </div>

        {errors.root?.serverError && (
          <span className="signup-error">
            {errors.root.serverError.message}
          </span>
        )}

        <button
          type="submit"
          className="btn btn-primary btn-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Signing Up..." : "Sign Up"}
        </button>
      </form>
    </div>
  );
}

export default SignUpForm;
