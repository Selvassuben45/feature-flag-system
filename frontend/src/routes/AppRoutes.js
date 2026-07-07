import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Home from "../pages/Home";
import Login from "../pages/Login";
import FeatureCheck from "../pages/FeatureCheck";
import SuperAdminDashboard from "../pages/SuperAdminDashboard";
import AdminDashboard from "../pages/AdminDashboard";
import NotFound from "../pages/NotFound";
import Signup from "../pages/Signup";
import PrivateRoute from "../components/common/PrivateRoute";
function AppRoutes() {

  return (

  <BrowserRouter>
    <Navbar />
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/login" element={<Login />} />

        <Route path="/check-feature" element={<FeatureCheck />} />

        <Route path="/super-admin" element={
          <PrivateRoute role="SUPER_ADMIN">
            <SuperAdminDashboard />
          </PrivateRoute>
        } />

        <Route path="/admin" element={
          <PrivateRoute role="ADMIN">
            <AdminDashboard />
          </PrivateRoute>
        } />

        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>

  );

}

export default AppRoutes;