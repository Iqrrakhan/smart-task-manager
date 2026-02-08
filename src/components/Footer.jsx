import { useState } from "react";

function Footer({ isDarkMode, toggleTheme }) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);

  const handleLogout = () => {
    // Clear local storage and reset app
    localStorage.removeItem("smart-task-manager-data");
    window.location.reload();
  };

  return (
    <footer className={`border-t px-6 py-4 flex items-center justify-between ${isDarkMode ? "bg-sidebar border-slate-800 text-white" : "bg-blue-100 border-blue-300 text-slate-900"}`}>
      {/* Settings */}
      <div className="relative">
        <button
          onClick={() => setShowSettingsMenu(!showSettingsMenu)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${isDarkMode ? "bg-card hover:bg-hoverblue hover:shadow-[0_0_15px_#00ff9f33]" : "bg-white hover:bg-blue-200 border border-blue-300"}`}
        >
          ⚙️ Settings
        </button>

        {/* Settings Menu */}
        {showSettingsMenu && (
          <div className={`absolute bottom-full mb-2 left-0 rounded-lg shadow-lg w-56 border ${isDarkMode ? "bg-card border-slate-700" : "bg-white border-blue-300"}`}>
            <button
              onClick={() => {
                toggleTheme();
                setShowSettingsMenu(false);
              }}
              className={`w-full text-left px-4 py-3 transition flex items-center justify-between border-b ${isDarkMode ? "border-slate-700 hover:bg-slate-900" : "border-blue-300 hover:bg-blue-50"}`}
            >
              <span>Theme</span>
              <span className="text-sm">{isDarkMode ? "🌙 Dark" : "☀️ Light"}</span>
            </button>
          </div>
        )}
      </div>

      {/* User Profile */}
      <div className="relative">
        <button
          onClick={() => setShowProfileMenu(!showProfileMenu)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${isDarkMode ? "bg-card hover:bg-hoverblue hover:shadow-[0_0_15px_#00ff9f33]" : "bg-white hover:bg-blue-200 border border-blue-300"}`}
        >
          👤 Profile
        </button>

        {/* Profile Menu */}
        {showProfileMenu && (
          <div className={`absolute bottom-full mb-2 right-0 rounded-lg shadow-lg w-48 border ${isDarkMode ? "bg-card border-slate-700" : "bg-white border-blue-300"}`}>
            <div className={`px-4 py-3 border-b ${isDarkMode ? "border-slate-700" : "border-blue-300"}`}>
              <p className="text-sm font-semibold">Guest User</p>
              <p className={`text-xs ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>guest@example.com</p>
            </div>
            <button
              onClick={handleLogout}
              className={`w-full text-left px-4 py-2 transition rounded-b-lg ${isDarkMode ? "text-red-400 hover:bg-slate-900" : "text-red-500 hover:bg-blue-50"}`}
            >
              🚪 Logout
            </button>
          </div>
        )}
      </div>
    </footer>
  );
}

export default Footer;
