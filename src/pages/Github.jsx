import { useEffect, useState } from "react";
import axios from "axios";
import "../pages/Github.css"; // Make sure path matches your file location

const Github = () => {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUser = async () => {
    if (!username) return;

    setLoading(true);
    setError("");
    setUser(null);

    try {
      const response = await axios.get(`https://api.github.com/users/${username}`);
      setUser(response.data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError("❌ User does not exist");
      } else {
        setError("❌ Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="github-container">
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button onClick={fetchUser}>Search</button>
      </div>

      {loading && <p className="status-message">🔄 Loading...</p>}
      {error && <p className="status-message">{error}</p>}
      {!user && !loading && !error && (
        <p className="status-message">🔍 Search a GitHub user to get started</p>
      )}

      {user && (
        <div className="user-card">
          <img src={user.avatar_url} alt="User Avatar" />
          <h2>{user.name || user.login}</h2>
          <p>📍 {user.location || "Location not available"}</p>
          <p>🧑‍💼 {user.bio || "No bio available"}</p>
          <p>👥 Followers: {user.followers}</p>
          <p>📁 Public Repos: {user.public_repos}</p>
        </div>
      )}
    </div>
  );
};

export default Github;
