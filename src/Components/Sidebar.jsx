import { Link } from "react-router-dom";
import { FaHome, FaPills, FaBell, FaUser, FaSignOutAlt} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="brand">
        <FaPills />
        <span>MediTime</span>
      </div>

      <div className="menu">
        <Link to="/dashboard"><FaHome /> Dashboard</Link>
        <Link to="/medicines"><FaPills />My Medicines</Link>
        <Link to="/add-medicine"><FaPills />Add Medicine</Link>
        <Link to="/reminders"><FaBell />Reminders</Link>
        <Link to="/profile"><FaUser />Profile</Link>
      </div>
      <Link className="logout" to="/"><FaSignOutAlt />Logout</Link>
    </div>
  );
}

export default Sidebar
