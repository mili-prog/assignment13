import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  FileBarChart,
  Settings,
  GraduationCap
} from "lucide-react";

const Sidebar = () => {
  const menu = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Students", path: "/students", icon: Users },
    { name: "Attendance", path: "/attendance", icon: ClipboardCheck },
    { name: "Reports", path: "/reports", icon: FileBarChart },
    { name: "Settings", path: "/settings", icon: Settings }
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <GraduationCap size={30} />
        <span>Attendify</span>
      </div>

      <p className="menu-title">MAIN MENU</p>

      <nav>
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <p>Student Attendance</p>
        <small>Management System</small>
        <small>© 2026 Attendify</small>
      </div>
    </aside>
  );
};

export default Sidebar;