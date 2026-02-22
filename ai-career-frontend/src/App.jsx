import { Routes, Route, Link } from "react-router-dom";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm p-4 flex justify-between">
        <h1 className="font-bold">AI Career Assistant</h1>
        <div className="space-x-4">
          <Link to="/" className="text-sm font-medium">
            User
          </Link>
          <Link to="/admin" className="text-sm font-medium">
            Admin
          </Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<UserDashboard />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </div>
  );
}

export default App;