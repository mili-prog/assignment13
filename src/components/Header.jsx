import { Bell, Search, UserCircle } from "lucide-react";

const Header = () => {
  return (
    <header className="header">
      <div>
        <h2>Student Management Portal</h2>
        <p>Manage students and attendance efficiently</p>
      </div>

      <div className="header-right">
        <div className="header-search">
          <Search size={17} />
          <span>Attendance System</span>
        </div>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="admin-profile">
          <UserCircle size={32} />
          <div>
            <strong>Administrator</strong>
            <small>Admin</small>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;