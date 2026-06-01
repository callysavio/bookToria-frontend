import { Routes, Route } from "react-router-dom";

import Home from "./pages/public/Home";
import BlogDetails from "./pages/public/BlogDetails";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import VerifyOtp from "./pages/auth/VerifyOtp";

import Dashboard from "./pages/admin/Dashboard";
import CreateBlog from "./pages/admin/CreateBlog";
import Blogs from "./pages/admin/Blogs";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blog/:id" element={<BlogDetails />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify-otp" element={<VerifyOtp />} />

      <Route path="/admin" element={<Dashboard />} />
      <Route path="/admin/blogs" element={<Blogs />} />
      <Route path="/admin/create-blog" element={<CreateBlog />} />

    </Routes>
  );
}

export default App;