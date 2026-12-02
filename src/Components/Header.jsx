import { FaBell, FaSearch } from "react-icons/fa";

function Header({ search, setSearch }) {

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="header">
      <div className="search-box">
        <FaSearch />
        <input type="text" placeholder="Search medicine..." value={search || ""} onChange={(e) => setSearch && setSearch(e.target.value)}/>
      </div>
      <div className="header-right">
        <div className="notification">
          <FaBell />
          <span>3</span>
        </div>

        <div className="user-info">
          <div className="avatar">
            {user?.name?.charAt(0) || "M"}
          </div>
          <div>
            <strong>
              {user?.name || "Manoj"}
            </strong>
            <small>User</small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header