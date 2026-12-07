import { useAuth } from "../services/useAuth";
import { Link } from "react-router-dom";

function Profile() {
  const { user } = useAuth();

  if (!user) {
    return <p>Please sign in</p>;
  }

  return (
    <div>
      <h1>Profile</h1>

      {user.image && (
        <Link to="/settings">
          <img
            src={user.image}
            alt={user.username}
            width={150}
            style={{
              cursor: "pointer",
              borderRadius: "50%",
            }}
          />
        </Link>
      )}

      <Link to="/settings">
        <h2>{user.username}</h2>
      </Link>
      <Link to="/settings">
        <h2>{user.email}</h2>
      </Link>
    </div>
  );
}

export default Profile;
