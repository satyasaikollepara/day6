import React, { useState } from "react";
import "../App.css";
import usersData from "../data/usersData";

function App() {

  const [username, setUsername] = useState("");
  const [searchUser, setSearchUser] = useState("satya");

  const [tab, setTab] = useState("overview");

  const profile = usersData[searchUser];


  function searchProfile() {

    if (usersData[username]) {

      setSearchUser(username);

      setTab("overview");

    } else {

      alert("User not found");

    }
  }


  return (

    <div className="container">

      <h1>GitHub User Profile</h1>


      {/* search box */}

      <div className="search-box">

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button onClick={searchProfile}>
          Search
        </button>

      </div>


      {/* username buttons */}

      <div className="suggestions">

        {Object.keys(usersData).map((user) => (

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


      {/* profile card */}

      <div className="profile-card">

        <h2>{profile.name}</h2>

        <p>{profile.bio}</p>

        <div className="details">

          <span>
            Followers: {profile.followers}
          </span>

          <span>
            Following: {profile.following}
          </span>

        </div>

      </div>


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

        {tab === "overview" && (

          <div>

            <p>
              Username: {searchUser}
            </p>

            <p>
              Location: {profile.location}
            </p>

            <p>
              Company: {profile.company}
            </p>

          </div>

        )}


        {/* repositories */}

        {tab === "repositories" && (

          <div>

            {profile.repos.map((repo) => (

              <div
                className="repo-card"
                key={repo.id}
              >

                <h3>{repo.name}</h3>

                <p>
                  Language: {repo.language}
                </p>

                <p>
                  Stars: {repo.stars}
                </p>

              </div>

            ))}

          </div>

        )}


        {/* followers */}

        {tab === "followers" && (

          <div>

            {profile.followersList.map((follower) => (

              <div
                className="follower-card"
                key={follower.id}
              >
                {follower.name}
              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default App;