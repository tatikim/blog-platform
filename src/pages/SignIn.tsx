import { useForm } from "react-hook-form";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../services/useAuth";
type SignInFormData = {
  email: string;
  password: string;
};

function SignInForm() {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormData>();

  async function onSubmit(data: SignInFormData) {
    try {
      const user = await loginUser(data);

      localStorage.setItem("token", user.token);
      setUser(user);
      navigate("/articles");
    } catch (error) {
      console.error("Login failed:", error);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>Email:</label>
        <input
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Email is invalid",
            },
          })}
        />
        {errors.email && (
          <span style={{ color: "red" }}>
            {errors.email.message}
          </span>
        )}
      </div>

      <div>
        <label>Password:</label>

        <input
          type="password"
          {...register("password", {
            required: "Password is required",
          })}
        />

        {errors.password && (
          <span style={{ color: "red" }}>
            {errors.password.message}
          </span>
        )}
      </div>

      <button
        type="submit"
        className="btn btn-primary btn-full"
      >
        Sign In
      </button>
    </form>
  );
}

export default SignInForm;
