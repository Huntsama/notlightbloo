import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import Login from './Login';
import Dashboard from './Dashboard';
import AddImage from './AddImage';
import Modify from './Modify';
import Home from './Home';
import { useAuth } from './AuthContext';


const PrivateRoute = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<PrivateRoute />}>
            <Route path="dashboard" element={<Dashboard />}>
              <Route path="home" element={<Home />} />
              <Route path="addimage" element={<AddImage />} />
              <Route path="modify" element={<Modify />} />
              {/* Redirect /dashboard to /dashboard/home as default */}
              <Route index element={<Navigate replace to="home" />} />
            </Route>
            {/* Redirect root to /dashboard/home */}
            <Route index element={<Navigate replace to="dashboard/home" />} />
          </Route>
          <Route path="*" element={<Navigate replace to="/dashboard/home" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
