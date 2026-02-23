import {
  Home,
  User,
  LayoutDashboard,
  Plus,
  FileCheck,
  LogOut,
  HardHat,
  ChevronRight,
} from "lucide-react";

const menuItems = [
  { label: "Home",            icon: Home,            pageKey: "home" },
  { label: "My Account",      icon: User,            pageKey: "account" },
  { label: "Dashboard",       icon: LayoutDashboard, pageKey: "dashboard" },
  { label: "Add Test",        icon: Plus,            pageKey: "add-test" },
  { label: "Report Approval", icon: FileCheck,       pageKey: "approval" },
];

const DashboardSidebar = ({ isCollapsed, setIsCollapsed, activePage, setActivePage, user, onLogout }) => {
  return (
    <aside
      className={`fixed left-0 top-0 h-screen flex flex-col z-30 transition-all duration-300 ease-in-out ${
        isCollapsed ? "w-[72px]" : "w-[240px]"
      }`}
      style={{
        background: "linear-gradient(170deg, #f5c100 0%, #e6a800 100%)",
        boxShadow: "4px 0 24px rgba(245,193,0,0.18)",
      }}
    >
      {/* Logo */}
      <div
        className={`flex flex-col items-center pt-7 pb-5 transition-all ${
          isCollapsed ? "px-2" : "px-5"
        }`}
        style={{ borderBottom: "1px solid rgba(255,255,255,0.25)" }}
      >
        <div
          className={`flex items-center justify-center rounded-2xl bg-white shadow-md transition-all duration-300 ${
            isCollapsed ? "w-10 h-10" : "w-14 h-14"
          }`}
        >
          <HardHat
            className={`transition-all duration-300 ${isCollapsed ? "w-5 h-5" : "w-7 h-7"}`}
            style={{ color: "#e6a800" }}
          />
        </div>

        {!isCollapsed && (
          <div className="mt-3 text-center">
            <h1 className="text-base font-black text-gray-900 tracking-tight leading-none">
              bookURtest
            </h1>
            <p className="text-[9px] text-yellow-900/60 mt-1 tracking-[0.2em] uppercase font-semibold">
              Material Testing
            </p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 mt-3 px-2.5 space-y-0.5 overflow-y-auto">
        {!isCollapsed && (
          <p className="text-[9px] font-bold text-yellow-900/40 uppercase tracking-[0.15em] px-3 mb-2 mt-1">
            Navigation
          </p>
        )}
        {menuItems.map((item) => {
          const isActive = activePage === item.pageKey;
          return (
            <button
              key={item.pageKey}
              onClick={() => setActivePage(item.pageKey)}
              title={isCollapsed ? item.label : ""}
              className={`w-full flex items-center rounded-xl text-sm font-semibold transition-all duration-200 group ${
                isCollapsed ? "justify-center p-3" : "gap-3 px-3 py-2.5"
              } ${
                isActive
                  ? "bg-white text-yellow-700 shadow-md"
                  : "text-yellow-950/80 hover:bg-white/40 hover:text-yellow-950"
              }`}
            >
              <item.icon
                className={`flex-shrink-0 transition-all ${isCollapsed ? "w-5 h-5" : "w-4 h-4"} ${
                  isActive ? "text-yellow-600" : "text-yellow-900/70 group-hover:text-yellow-900"
                }`}
              />
              {!isCollapsed && (
                <>
                  <span className="flex-1 text-left">{item.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div
        className="pb-5 pt-3 px-2.5 space-y-2"
        style={{ borderTop: "1px solid rgba(255,255,255,0.25)" }}
      >
        {/* User info */}
        {!isCollapsed && user?.name && (
          <div className="px-3 py-2 rounded-xl bg-white/30 mb-1">
            <p className="text-xs font-bold text-yellow-950 truncate">{user.name}</p>
            <p className="text-[10px] text-yellow-900/50 truncate">{user.email}</p>
          </div>
        )}

        {/* Logout */}
        <button
          onClick={onLogout}
          title={isCollapsed ? "Logout" : ""}
          className={`w-full flex items-center rounded-xl text-sm font-semibold text-red-800/80 hover:bg-red-100/60 hover:text-red-700 transition-all duration-200 ${
            isCollapsed ? "justify-center p-3" : "gap-3 px-3 py-2.5"
          }`}
        >
          <LogOut className={`flex-shrink-0 ${isCollapsed ? "w-5 h-5" : "w-4 h-4"}`} />
          {!isCollapsed && <span>Logout</span>}
        </button>

        {/* Collapse toggle */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-center rounded-xl p-2.5 bg-white/30 hover:bg-white/50 transition-all duration-200"
        >
          <ChevronRight
            className={`w-4 h-4 text-yellow-900 transition-transform duration-300 ${
              isCollapsed ? "" : "rotate-180"
            }`}
          />
        </button>

        {!isCollapsed && (
          <p className="text-[9px] text-yellow-900/40 text-center font-medium">
            © 2026 bookURtest
          </p>
        )}
      </div>
    </aside>
  );
};

export default DashboardSidebar;