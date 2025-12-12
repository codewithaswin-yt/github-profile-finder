import React, { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState("");

  const fetchUser = async () => {
    if (username.trim() === "") {
      setError("Please enter a valid username");
      return;
    }

    try {
      setError("");
      const res = await fetch(`https://api.github.com/users/${username}`);
      if (!res.ok) {
        throw new Error("User not found");
      }
      const data = await res.json();
      setUserData(data);
    } catch (err) {
      setUserData(null);
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <h1>GitHub Profile Finder</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter GitHub username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button onClick={fetchUser}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {userData && (
        <div className="card">
          <img src={userData.avatar_url} alt="avatar" className="avatar" />

          <h2>{userData.name || "No Name Available"}</h2>
          <p className="username">@{userData.login}</p>

          <p className="bio">{userData.bio || "No bio available"}</p>

          <div className="stats">
            <div>
              <h3>{userData.followers}</h3>
              <p>Followers</p>
            </div>
            <div>
              <h3>{userData.following}</h3>
              <p>Following</p>
            </div>
            <div>
              <h3>{userData.public_repos}</h3>
              <p>Repos</p>
            </div>
          </div>

          <a
            href={userData.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="profile-btn"
          >
            View Profile
          </a>
        </div>
      )}
    </div>
  );
}

export default App;
