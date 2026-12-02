import Sidebar from "../Components/Sidebar";
import Header from "../Components/Header";
import { FaUser } from "react-icons/fa";

function Profile() {

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="page">
          <h1>My Profile</h1>
          <div className="profile-card">
            <div className="profile-avatar">
              <FaUser />
            </div>
            <h2> {user?.name || "Manoj"}</h2>
            <p>{user?.email || "user@gmail.com"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile