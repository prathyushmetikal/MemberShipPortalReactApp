import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import AdminPanel from "./pages/AdminPanel";
import GroupManagement from "./pages/GroupManagement";
import SendMessage from "./SendMessage";
import EventsDashboard from "./pages/EventsDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import DashboardLayout from "./layouts/DashboardLayout";
import CreateEvent from "./pages/createEvent";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <Router>
      <>
        <Routes>

          {/* Public */}
          <Route path="/" element={<Login />} />

          {/* Protected Layout Wrapper */}
          <Route
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<EventsDashboard />} />
            <Route path="/send" element={<SendMessage />} />
            <Route path="/create-event" element={<CreateEvent />} />
          </Route>

          {/* Admin Layout Wrapper */}
          <Route
            element={
              <AdminRoute>
                <DashboardLayout />
              </AdminRoute>
            }
          >
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/admin/groups" element={<GroupManagement />} />
          </Route>

        </Routes>

        {/* 🔥 Toast Container MUST be outside Routes */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
        />
      </>
    </Router>
  );
}

export default App;