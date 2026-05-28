import React, { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [username, setUsername] = useState("");
  const [searchUser, setSearchUser] = useState("satya");

  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [followers, setFollowers] = useState([]);

  const [tab, setTab] = useState("overview");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const users = ["satya", "sai", "mani", "aakash", "abhi"];


  // fetch profile
  useEffect(() => {

    async function fetchProfile() {

      setLoading(true);
      setError("");

      try {

        const response = await fetch(
          `https://api.github.com/users/${searchUser}`
        );

        if (!response.ok) {
          throw new Error("User not found");
        }

        const data = await response.json();

        setProfile(data);

      } catch (err) {

        setError(err.message);

      } finally {

        setLoading(false);

      }
    }

    fetchProfile();

  }, [searchUser]);


  // fetch repositories
  useEffect(() => {

    async function fetchRepos() {

      const response = await fetch(
        `https://api.github.com/users/${searchUser}/repos`
      );

      const data = await response.json();

      setRepos(data);
    }

    if (tab === "repositories") {
      fetchRepos();
    }

  }, [searchUser, tab]);


  // fetch followers
  useEffect(() => {

    async function fetchFollowers() {

      const response = await fetch(
        `https://api.github.com/users/${searchUser}/followers`
      );

      const data = await response.json();

      setFollowers(data);
    }

    if (tab === "followers") {
      fetchFollowers();
    }

  }, [searchUser, tab]);


  // search function
  function searchUserProfile() {

    if (username !== "") {

      setSearchUser(username);

      setTab("overview");
    }
  }


  return (

    <div className="container">

      <h1>GitHub User Profile</h1>


      {/* search */}

      <div className="search-box">

        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button onClick={searchUserProfile}>
          Search
        </button>

      </div>


      {/* username buttons */}

      <div className="suggestions">

        {users.map((user) => (

          <button
            key={user}
            className="user-btn"
            onClick={() => {
              setSearchUser(user);
              setUsername(user);
            }}
          >
            {user}
          </button>

        ))}

      </div>


      {/* error */}

      {error && <p className="error">{error}</p>}


      {/* loading */}

      {loading ? (

        <p className="loading">Loading...</p>

      ) : (

        profile && (

          <div className="profile-card">

            <h2>{profile.name}</h2>

            <p>{profile.bio}</p>

            <div className="details">

              <span>
                Followers: {profile.followers}
              </span>

              <span>
                Repositories: {profile.public_repos}
              </span>

            </div>

          </div>

        )

      )}


      {/* tabs */}

      <div className="tabs">

        <button
          className={tab === "overview" ? "active" : ""}
          onClick={() => setTab("overview")}
        >
          Overview
        </button>

        <button
          className={tab === "repositories" ? "active" : ""}
          onClick={() => setTab("repositories")}
        >
          Repositories
        </button>

        <button
          className={tab === "followers" ? "active" : ""}
          onClick={() => setTab("followers")}
        >
          Followers
        </button>

      </div>


      {/* overview */}

      <div className="tab-content">

        {tab === "overview" && profile && (

          <div>

            <p>
              Username: {profile.login}
            </p>

            <p>
              Location: {profile.location || "Not Available"}
            </p>

            <p>
              Company: {profile.company || "Not Available"}
            </p>

            <p>
              Following: {profile.following}
            </p>

          </div>

        )}


        {/* repositories */}

        {tab === "repositories" && (

          <div>

            {repos.map((repo) => (

              <div className="repo-card" key={repo.id}>

                <h3>{repo.name}</h3>

                <p>
                  Language: {repo.language || "No Language"}
                </p>

                <p>
                  Stars: {repo.stargazers_count}
                </p>

              </div>

            ))}

          </div>

        )}


        {/* followers */}

        {tab === "followers" && (

          <div>

            {followers.map((follower) => (

              <div
                className="follower-card"
                key={follower.id}
              >
                {follower.login}
              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default App;