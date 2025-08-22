// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";

// Page imports
import HelpPage from "./pages/HelpPage";
import KnowYourProductPage from "./pages/KnowYourProductPage";
import LoginPage from "./pages/LoginPage";
import ManageDevicePage from "./pages/ManageDevicePage";
import ManageUserPage from "./pages/ManageUserPage";
import NotificationPage from "./pages/NotificationPage";
import ReportsPage from "./pages/ReportsPage";
import SettingsPage from "./pages/SettingsPage";
import SignUpPage from "./pages/SignUpPage";
import SummaryPage from "./pages/Summary";
import WellnessWorkPage from "./pages/WellnessWorkPage";

// ProtectedRoute
import ProtectedRoute from "./context/ProtectedRoute";


function App() {
  const user = { name: "Rajashri Shirude", email: "rajashri@actin.com", role: "superadmin" };
  const role = "superadmin"; // Example

  return (
    <Layout role={role} user={user}>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute allowedRoles={["superadmin", "admin", "ergo-expert"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <ProtectedRoute allowedRoles={["superadmin", "admin"]}>
              <ReportsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/help"
          element={
            <ProtectedRoute allowedRoles={["superadmin", "admin", "ergo-expert"]}>
              <HelpPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/know-your-product"
          element={
            <ProtectedRoute allowedRoles={["superadmin", "admin", "ergo-expert"]}>
              <KnowYourProductPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-device"
          element={
            <ProtectedRoute allowedRoles={["superadmin", "admin"]}>
              <ManageDevicePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-user"
          element={
            <ProtectedRoute allowedRoles={["superadmin", "admin", "ergo-expert"]}>
              <ManageUserPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute allowedRoles={["superadmin", "admin", "ergo-expert"]}>
              <NotificationPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute allowedRoles={["superadmin", "admin"]}>
              <SettingsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/summary"
          element={
            <ProtectedRoute allowedRoles={["superadmin", "admin", "ergo-expert"]}>
              <SummaryPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/wellness-work"
          element={
            <ProtectedRoute allowedRoles={["superadmin", "admin", "ergo-expert"]}>
              <WellnessWorkPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Layout>
  );
}
export default App;
