import Sidebar from "../components/Sidebar";

function Profile() {
  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  return (
    <div className="app-layout">

      <Sidebar />

      <main className="main-content">

        <div className="topbar">
          <div>
            <h1>Profile</h1>
            <p>Your GameHub account</p>
          </div>
        </div>

        <div className="profile-card">

          <div className="profile-avatar">
            👤
          </div>

          <h2>
            {user.username || "Player"}
          </h2>

          <p>
            {user.email || "No email available"}
          </p>

        </div>

      </main>

    </div>
  );
}

export default Profile;