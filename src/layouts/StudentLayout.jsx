
import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Sparkles,
  BookOpen,
  ClipboardCheck,
  CalendarDays,
  Users,
  ChartNoAxesCombined,
  Settings,
  Menu,
  X,
  ChevronRight,
  GraduationCap,
  Bell,
  MoreHorizontal,
} from "lucide-react";

const navigation = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "AI Study Assistant",
    path: "/dashboard/ai-study",
    icon: Sparkles,
  },
  {
    label: "Notes Library",
    path: "/dashboard/notes",
    icon: BookOpen,
  },
  {
    label: "Examination Centre",
    path: "/dashboard/exams",
    icon: ClipboardCheck,
  },
  {
    label: "Study Planner",
    path: "/dashboard/planner",
    icon: CalendarDays,
  },
  {
    label: "Student Community",
    path: "/dashboard/community",
    icon: Users,
  },
  {
    label: "My Analytics",
    path: "/dashboard/analytics",
    icon: ChartNoAxesCombined,
  },
];

const mobileNavigation = navigation.slice(0, 4);

export default function StudentLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const currentPage =
    navigation.find((item) => item.path === location.pathname)?.label ||
    (location.pathname === "/dashboard/settings"
      ? "Settings"
      : "Student Workspace");

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <div className="student-app">

      {/* Desktop Sidebar */}
      <aside className="student-sidebar">
        <NavLink to="/dashboard" className="student-brand">
          <span className="brand-icon">
            <GraduationCap size={23} />
          </span>
          <span>Class<span>Nest</span></span>
        </NavLink>

        <div className="sidebar-section-label">
          WORKSPACE
        </div>

        <nav className="sidebar-navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/dashboard"}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} strokeWidth={1.9} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <NavLink
            to="/dashboard/settings"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <Settings size={19} />
            <span>Settings</span>
          </NavLink>

          <div className="sidebar-profile">
            <div className="profile-avatar">S</div>
            <div className="profile-details">
              <strong>Student Account</strong>
              <span>My workspace</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Application */}
      <main className="student-main">

        {/* Top Header */}
        <header className="student-topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>

            <div>
              <span className="topbar-label">CLASSNEST WORKSPACE</span>
              <h1>{currentPage}</h1>
            </div>
          </div>

          <div className="topbar-right">
            <span className="topbar-greeting">
              Welcome back!
            </span>

            <button
              className="notification-button"
              aria-label="Notifications"
              type="button"
            >
              <Bell size={19} />
              <span className="notification-dot"></span>
            </button>

            <div className="topbar-avatar">S</div>
          </div>
        </header>

        {/* Page Content */}
        <div className="student-page-content">
          <Outlet />
        </div>
      </main>

      {/* Mobile Navigation */}
      <nav className="mobile-bottom-navigation">
        {mobileNavigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `mobile-nav-item ${isActive ? "active" : ""}`
              }
            >
              <Icon size={20} />
              <span>
                {item.label === "AI Study Assistant"
                  ? "AI Study"
                  : item.label === "Examination Centre"
                    ? "Exams"
                    : item.label === "Notes Library"
                      ? "Notes"
                      : "Home"}
              </span>
            </NavLink>
          );
        })}

        <button
          className={`mobile-nav-item ${
            mobileMenuOpen ? "active" : ""
          }`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          type="button"
        >
          <MoreHorizontal size={21} />
          <span>More</span>
        </button>
      </nav>

      {/* Mobile More Menu */}
      {mobileMenuOpen && (
        <div className="mobile-more-menu">
          {navigation.slice(4).map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `mobile-more-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.label}</span>
                <ChevronRight size={16} />
              </NavLink>
            );
          })}

          <NavLink
            to="/dashboard/settings"
            onClick={closeMobileMenu}
            className="mobile-more-link"
          >
            <Settings size={19} />
            <span>Settings</span>
            <ChevronRight size={16} />
          </NavLink>
        </div>
      )}
    </div>
  );
    }
    
