import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

import {
  Activity,
  LayoutDashboard,
  HeartPulse,
  Sparkles,
  Apple,
  Brain,
  ListChecks,
  Bookmark,
  LogOut,
  LogIn,
  UserPlus,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Health", path: "/health", icon: HeartPulse },
  { name: "Skin", path: "/skin", icon: Sparkles },
  { name: "Nutrition", path: "/nutrition", icon: Apple },
  { name: "Mind", path: "/mind", icon: Brain },
  { name: "Daily Checklist", path: "/daily", icon: ListChecks },
  { name: "Saved Tips", path: "/saved", icon: Bookmark }
];

function Sidebar({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  function handleLogout() {
    logout();
    setMobileOpen(false);
    toast("You have been logged out");
    navigate("/");
  }

  const labelStyle = collapsed ? "md:hidden" : "";

  const linkStyle =
    "flex items-center gap-3 px-3 py-3 rounded-lg " +
    "no-underline text-sm hover:bg-green-50";

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-800">

      {mobileOpen && (
        <button
          aria-label="Close sidebar"
          className="fixed inset-0 z-30 bg-black/40 border-0 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}


      <aside
        className={`
          fixed md:sticky top-0 left-0 z-40
          h-screen shrink-0 flex-col bg-white
          border-0 border-r border-solid border-gray-200
          p-4 overflow-y-auto
          ${collapsed ? "w-64 md:w-20" : "w-64"}
          ${mobileOpen ? "flex" : "hidden md:flex"}
        `}
      >


        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 mb-8 px-2
                     text-green-700 no-underline"
        >
          <Activity size={30} className="shrink-0" />

          <span className={`text-2xl font-bold ${labelStyle}`}>
            Trifecta
          </span>
        </Link>

        <button
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
          className="absolute top-5 right-4 bg-transparent
                     border-0 cursor-pointer md:hidden"
        >
          <X size={22} />
        </button>


        <nav className="flex flex-col gap-2">

          {menuItems.map(item => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                title={item.name}
                aria-label={item.name}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `${linkStyle} ${
                    isActive
                      ? "bg-green-100 text-green-800 font-semibold"
                      : "text-gray-600"
                  }`
                }
              >
                <Icon size={21} className="shrink-0" />

                <span className={labelStyle}>
                  {item.name}
                </span>
              </NavLink>
            );
          })}

        </nav>

        {/* User Account */}

        <div className="mt-auto pt-5">

          {user ? (
            <>
              <div className="flex items-center gap-3 mb-3 px-2">

                <div className="w-9 h-9 shrink-0 rounded-full
                                bg-green-100 text-green-800
                                flex items-center justify-center font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>

                <div className={`min-w-0 ${labelStyle}`}>
                  <p className="m-0 text-sm font-semibold truncate">
                    {user.name}
                  </p>

                  <p className="m-0 text-xs text-gray-500 truncate">
                    {user.email}
                  </p>
                </div>

              </div>

              <button
                onClick={handleLogout}
                title="Log out"
                aria-label="Log out"
                className={`${linkStyle} w-full border-0
                            bg-transparent cursor-pointer text-red-600`}
              >
                <LogOut size={21} className="shrink-0" />

                <span className={labelStyle}>Log out</span>
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                onClick={() => setMobileOpen(false)}
                className={linkStyle}
                aria-label="Log in"
              >
                <LogIn size={21} className="shrink-0" />
                <span className={labelStyle}>Log in</span>
              </NavLink>

              <NavLink
                to="/signup"
                onClick={() => setMobileOpen(false)}
                className={linkStyle}
                aria-label="Sign up"
              >
                <UserPlus size={21} className="shrink-0" />
                <span className={labelStyle}>Sign up</span>
              </NavLink>
            </>
          )}

        </div>

      </aside>


      <div className="flex-1 min-w-0">



        <header className="sticky top-0 z-20 bg-white
                           flex items-center gap-4 px-5 h-16
                           border-0 border-b border-solid border-gray-200">

          <button
            onClick={() => setCollapsed(!collapsed)}
            aria-label="Toggle sidebar"
            aria-expanded={!collapsed}
            className="hidden md:flex bg-transparent
                       border-0 cursor-pointer p-1"
          >
            {collapsed
              ? <PanelLeftOpen size={23} />
              : <PanelLeftClose size={23} />}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Open sidebar"
            aria-expanded={mobileOpen}
            className="md:hidden bg-transparent
                       border-0 cursor-pointer p-1"
          >
            <Menu size={24} />
          </button>

          <span className="font-semibold">
            Wellness Workspace
          </span>

          <span className="hidden sm:block ml-auto text-sm text-gray-500">
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long"
            })}
          </span>

        </header>


        <main className="p-4 md:p-6">
          {children}
        </main>

      </div>

    </div>
  );
}

export default Sidebar;