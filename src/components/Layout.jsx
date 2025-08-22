import { useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import ProfileAvatar from "./ProfileAvatar";

export default function Layout({ children, role, user }) {
  const location = useLocation();
  const showHeader = ["/", "/reports"].includes(location.pathname);

  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Sidebar - collapses on smaller screens */}
      <div className="hidden md:flex">
        <Sidebar role={role} />
      </div>

      <div className="flex-1 flex flex-col w-full">
        {/* Top header */}
        <div className="flex items-center px-4 sm:px-6 py-3 sm:py-4 bg-[var(--bg-primary)]">
          {showHeader && (
            <Header
              user={user}
              location="Mumbai PL-13"
            />
          )}

          {/* Push avatar to right */}
          <div className="ml-auto">
            <ProfileAvatar user={user} />
          </div>
        </div>

        {/* Content wrapper */}
        <main className="flex-1  px-3 sm:px-6 py-4">
          {children}
        </main>
      </div>
    </div>
  );
}
