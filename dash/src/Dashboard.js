import React from "react";
import { useAuth } from "./AuthContext";
import { Navigate, Link, Outlet } from "react-router-dom";

function Dashboard() {
  const { isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  const handleLogout = () => {
    logout();
  };

  return (
    // Use "flex" and "min-h-screen" to make the whole container fill the viewport height
    <div className="flex min-h-screen">
      {/* Fixed sidebar using "h-screen" for full viewport height and "overflow-y-auto" to make it independently scrollable */}
      <div className="w-64 bg-gray-800 text-white p-5 fixed inset-y-0 overflow-y-auto">
        <ul className="space-y-3">
          <h1 className="text-xl font-semibold">Dashboard</h1>
          <li><Link to="/dashboard/home" className="block py-2 px-4 rounded hover:bg-gray-600">Home</Link></li>
          <li><Link to="/dashboard/addimage" className="block py-2 px-4 rounded hover:bg-gray-600">Add Image</Link></li>
          <li><Link to="/dashboard/modify" className="block py-2 px-4 rounded hover:bg-gray-600">Modify</Link></li>
          <li><button onClick={handleLogout} className="w-full text-left py-2 px-4 rounded hover:bg-red-600">Logout</button></li>
        </ul>
      </div>

      {/* Main content with "ml-64" to offset for the sidebar width and "flex-grow" to take up remaining space */}
      <div className="bg-gray-100 flex-grow p-5 ml-64">
        <Outlet />
      </div>
    </div>
  );
}

export default Dashboard;
