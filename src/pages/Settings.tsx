import { useForm } from "react-hook-form";
import { useAuth } from "../services/useAuth";
import { updateUser } from "../services/authService";
type SettingsFormData = {
  username: string;
  email: string;
  password: string;
  image: string;
};

function Settings() {
  const { user, setUser } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SettingsFormData>({
    defaultValues: {
      username: user?.username ?? "",
      email: user?.email ?? "",
      password: "",
      image: "",
    },
  });

  async function onSubmit(data: SettingsFormData) {
    if (!user) return;

    try {
      const updatedUser = await updateUser(
        data,
        user.token,
      );

      setUser(updatedUser);
      localStorage.setItem("token", updatedUser.token);
    } catch (error) {
      console.error("Update user error:", error);
      alert(
        "Не удалось обновить пользователя. Проверь Console.",
      );
    }
  }

  return (
    <div>
      <h1>Settings</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Username</label>
          <input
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
            <p>{errors.username.message}</p>
          )}
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email",
              },
            })}
          />
          {errors.email && <p>{errors.email.message}</p>}
        </div>

        <div>
          <label>New password</label>
          <input
            type="password"
            {...register("password", {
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
            <p>{errors.password.message}</p>
          )}
        </div>

        <div>
          <label>Avatar URL</label>
          <input
            {...register("image", {
              pattern: {
                value: /^https?:\/\/.+/,
                message: "Enter a valid URL",
              },
            })}
          />
          {errors.image && <p>{errors.image.message}</p>}
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-mt"
        >
          Update User
        </button>
      </form>
    </div>
  );
}

export default Settings;
