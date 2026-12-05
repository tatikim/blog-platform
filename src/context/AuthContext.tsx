import {
  createContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { getCurrentUser } from "../services/authService";
type User = {
  email: string;
  username: string;
  token: string;
};

type AuthContextType = {
  user: User | null;
  setUser: (user: User | null) => void;
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {},
});

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({
  children,
}: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    async function loadUser() {
      const token = localStorage.getItem("token");

      if (token) {
        try {
          const user = await getCurrentUser(token);
          setUser(user);
        } catch {
          localStorage.removeItem("token");
          setUser(null);
        }
      }
    }

    loadUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}
