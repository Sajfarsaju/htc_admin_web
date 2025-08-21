import "./App.css";
import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

// Components
import Sidebar from "./Components/sidebar";
import DashboardPage from "./Pages/DashboardPage";

// Standalone Pages
import SignInPage from "./Pages/signinPage";
import SignUpPage from "./Pages/signupPage";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Listen for system dark mode preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDarkMode(mediaQuery.matches);
    const updateDarkMode = (e) => setIsDarkMode(e.matches);
    mediaQuery.addEventListener("change", updateDarkMode);
    return () => mediaQuery.removeEventListener("change", updateDarkMode);
  }, []);

  // Main App Content (separated for Router context)
  function AppContent() {
    const location = useLocation();
    const hideSidebarPaths = ["/signin", "/signup"];
    const shouldHideSidebar = hideSidebarPaths.includes(location.pathname);

    return (
      <div
        className={`flex min-h-screen w-full ${
          isDarkMode ? "dark" : "bg-white"
        }`}
      >
        {!shouldHideSidebar && <Sidebar />}
        <main
          className={
            shouldHideSidebar
              ? "w-full"
              : "flex-1 ml-16 md:ml-0 overflow-y-auto"
          }
        >
          <Routes>
            {/* Auth Pages */}
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/signup" element={<SignUpPage />} />

            {/* Dashboard - Default route */}
            <Route path="/" element={<DashboardPage />} />

            {/* Add more routes here as needed */}
            <Route path="/dashboard" element={<DashboardPage />} />

            {/* 404 Not Found */}
            <Route
              path="*"
              element={
                <div className="flex items-center justify-center h-screen">
                  <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                      404
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                      Page not found
                    </p>
                  </div>
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    );
  }

  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
