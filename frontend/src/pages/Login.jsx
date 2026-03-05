import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";

function Login() {

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState("");

  const handleLogin = async () => {

    setError("");
    setLoading(true);

    try {

      const res = await api.post("/auth/login", {
        email,
        password
      });

      const token = res.data.access_token || res.data.token;

      if (!token) {
        setError("Token not returned from server");
        return;
      }

      login(token);

      const role = res.data.role;

      if (role === "OWNER") navigate("/analytics");
      else if (role === "SUPER_ADMIN") navigate("/approve-events");
      else if (role === "ADMIN") navigate("/create-event");
      else navigate("/events");

    } catch (error) {

      setError(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        "Login failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

<div className="min-h-screen grid md:grid-cols-2">

{/* Left Hero Section */}

<div className="hidden md:flex bg-gray-900 text-white items-center justify-center">

<div className="text-center px-10">

<h1 className="text-4xl font-bold mb-4">
Welcome Back
</h1>

<p className="text-lg">
Discover and book amazing events around you.
</p>

</div>

</div>


{/* Login Form */}

<div className="flex items-center justify-center bg-gray-100">

<div className="bg-white shadow-xl rounded-xl p-8 w-96">

<h2 className="text-2xl font-bold text-center mb-6">
Login to EventSphere
</h2>

{error && (
<div className="bg-red-100 text-red-600 p-2 mb-4 rounded text-sm">
{error}
</div>
)}

<label className="text-sm text-gray-600">Email</label>

<input
type="email"
className="border w-full p-2 rounded mt-1 mb-4 focus:ring-2 focus:ring-blue-500"
placeholder="Enter your email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<label className="text-sm text-gray-600">Password</label>

<input
type="password"
className="border w-full p-2 rounded mt-1 mb-6 focus:ring-2 focus:ring-blue-500"
placeholder="Enter your password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button
onClick={handleLogin}
disabled={loading}
className="w-full bg-gray-900 text-white py-2 rounded hover:bg-gray-700 transition"
>
{loading ? "Logging in..." : "Login"}
</button>

<p className="text-sm text-center mt-4">

Don't have an account?

<Link to="/register" className="text-blue-600 ml-1 hover:underline">
Register
</Link>

</p>

</div>

</div>

</div>

  );
}

export default Login;