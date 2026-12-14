import { useAuth } from "../services/useAuth";
import { Link } from "react-router-dom";
import "../styles/Header.css";
function Header() {
  const { user, setUser } = useAuth();

  function handleLogout() {
    localStorage.removeItem("token");
    setUser(null);
  }

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/articles" className="header-logo">
          BlogPlatform
        </Link>

        <nav className="header-nav">
          <Link to="/articles" className="header-link">
            Articles
          </Link>

          {user ? (
            <div className="header-user">
              <Link
                to="/new-article"
                className="header-link"
              >
                New Article
              </Link>
              <Link
                to="/profile"
                className="header-username"
              >
                {user.username || user.email || "User"}
              </Link>

              <Link to="/settings" className="header-link">
                Settings
              </Link>

              <button
                className="header-logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/sign-in" className="header-link">
                Sign in
              </Link>

              <Link to="/sign-up" className="header-link">
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
