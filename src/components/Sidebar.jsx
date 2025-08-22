import { useState } from "react";
import {
  Home,
  Users,
  ClipboardList,
  Settings,
  Bell,
  HelpCircle,
  Package,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const menuConfig = {
  superadmin: [
    { name: "Summary", path: "/", icon: Home },
    { name: "Manage Users", path: "/manage-user", icon: Users },
    { name: "Wellness@work", path: "/wellness-work", icon: ClipboardList },
    { name: "Download Report", path: "/reports", icon: ClipboardList },
    { divider: true, label: "PRODUCT" },
    { name: "Manage Devices", path: "/devices", icon: Package },
    { name: "Know your product", path: "/product", icon: ClipboardList },
    { name: "Help", path: "/help", icon: HelpCircle },
  ],
  admin: [
    { name: "Summary", path: "/", icon: Home },
    { name: "Manage Users", path: "/manage-user", icon: Users },
    { name: "Download Report", path: "/reports", icon: ClipboardList },
  ],
  expert: [
    { name: "Summary", path: "/", icon: Home },
    { name: "Wellness@work", path: "/program", icon: ClipboardList },
    { name: "Reports", path: "/reports", icon: ClipboardList },
  ],
  user: [
    { name: "Summary", path: "/", icon: Home },
    { name: "Reports", path: "/reports", icon: ClipboardList },
  ],
};

export default function Sidebar({ role = "user" }) {
  const location = useLocation();
  const [active, setActive] = useState(location.pathname);

  const menus = menuConfig[role] || [];

  return (
    <div className="w-72 bg-[var(--bg-sidebar)] h-screen text-white flex flex-col p-4">
      {/* Logo */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[var(--accent)]">interio</h1>
        <p className="text-sm italic text-gray-400 ml-1">by Godrej</p>
      </div>

      {/* Menu */}
      <nav className="space-y-4 mt-20">
        {menus.map((item, i) => {
          if (item.divider) {
            return (
              <p
                key={i}
                className="mt-4 mb-2 text-xs font-normal text-gray-400 uppercase tracking-wide"
              >
                {item.label}
              </p>
            );
          }
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setActive(item.path)}
              className={`flex items-center rounded-lg transition w-full ${
                active === item.path
                  ? "bg-white text-[var(--accent)] font-semibold"
                  : "text-gray-200 hover:bg-gray-700"
              }`}
            >
              <div className="flex items-center gap-3 px-3 py-2 w-full">
                <Icon
                  size={18}
                  className={`${
                    active === item.path
                      ? "text-[var(--accent)]"
                      : "text-gray-300"
                  }`}
                />
                <span>{item.name}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="mt-auto space-y-2">
        <Link
          to="/notifications"
          className="flex items-center gap-3 px-3 py-2 hover:bg-gray-700 rounded-lg relative"
        >
          <Bell size={18} />
          <span>Notification</span>
          {/* Red dot for new notifications */}
          <span className="absolute left-2 top-2 w-2 h-2 rounded-full bg-red-500"></span>
        </Link>
        <Link
          to="/settings"
          className="flex items-center gap-3 px-3 py-2 hover:bg-gray-700 rounded-lg"
        >
          <Settings size={18} />
          <span>Settings</span>
        </Link>
      </div>
    </div>
  );
}
