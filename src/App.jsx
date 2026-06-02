import { Routes, Route } from "react-router-dom";

import Home from "./pages/public/Home";
import BlogDetails from "./pages/admin/BlogDetails";
import PublicBlogDetails from "./pages/public/BlogDetails";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import VerifyOtp from "./pages/auth/VerifyOtp";

import Dashboard from "./pages/admin/Dashboard";
import CreateBlog from "./pages/admin/CreateBlog";
import Blogs from "./pages/admin/Blogs";

import DashboardLayout from "./layouts/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}

      <Route path="/" element={<Home />} />

      < Route
        path="/blog/:id"
        element={<PublicBlogDetails />}
      />

      {/* AUTH ROUTES */}

      < Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/verify-otp"
        element={<VerifyOtp />}
      />

      {/* ADMIN ROUTES */}

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >

        <Route
          index
          element={<Dashboard />}
        />

        <Route
          path="blogs"
          element={<Blogs />}
        />
        <Route
          path="blog/:id"
          element={<BlogDetails />}
        />
        <Route
          path="create-blog"
          element={<CreateBlog />}
        />
      </Route>
    </Routes>
  );
}

export default App;
