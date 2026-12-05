import { useAuth } from "../services/useAuth";

function Profile() {
  const { user } = useAuth();

  if (!user) {
    return <p>Please sign in</p>;
  }

  return (
    <div>
      <h1>Profile</h1>

      {user.image && (
        <img
          src={user.image}
          alt={user.username}
          width={150}
        />
      )}

      <h2>{user.username}</h2>
      <p>{user.email}</p>
    </div>
  );
}

export default Profile;