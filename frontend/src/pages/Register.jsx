import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

function Register() {

  const navigate = useNavigate();

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState("");

  const handleRegister = async () => {

    setError("");
    setLoading(true);

    try {

      await api.post("/users/register",{
        name,
        email,
        password
      });

      navigate("/login");

    } catch (error) {

      setError(
        error.response?.data?.detail ||
        "Registration failed"
      );

    } finally {

      setLoading(false);

    }

  };

return (

<div className="min-h-screen grid md:grid-cols-2 bg-gray-50">

{/* Hero */}

<div className="hidden md:flex bg-gray-900 text-white items-center justify-center">

<div className="text-center px-12 max-w-md">

<h1 className="text-4xl font-bold mb-4">
Join EventSphere
</h1>

<p className="text-lg opacity-90">
Create an account and start booking events.
</p>

</div>

</div>

{/* Register Form */}

<div className="flex items-center justify-center">

<div className="bg-white shadow-lg border border-gray-200 rounded-xl p-10 w-96">

<h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
Create Account
</h2>

{error && (
<div className="bg-red-100 text-red-600 p-2 mb-4 rounded text-sm">
{error}
</div>
)}

<label className="text-sm text-gray-600">
Name
</label>

<input
className="border border-gray-300 w-full p-2 rounded-md mt-1 mb-4 focus:ring-2 focus:ring-indigo-500 outline-none"
placeholder="Enter your name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<label className="text-sm text-gray-600">
Email
</label>

<input
type="email"
className="border border-gray-300 w-full p-2 rounded-md mt-1 mb-4 focus:ring-2 focus:ring-indigo-500 outline-none"
placeholder="Enter your email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<label className="text-sm text-gray-600">
Password
</label>

<input
type="password"
className="border border-gray-300 w-full p-2 rounded-md mt-1 mb-6 focus:ring-2 focus:ring-indigo-500 outline-none"
placeholder="Enter your password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button
onClick={handleRegister}
disabled={loading}
className="w-full bg-gray-900 text-white py-2 rounded-md hover:bg-gray-700 transition"
>
{loading ? "Creating account..." : "Register"}
</button>

<p className="text-sm text-center mt-4 text-gray-600">

Already have an account?

<Link to="/login" className="text-gray-900 ml-1 hover:underline">
Login
</Link>

</p>

</div>

</div>

</div>

);
}

export default Register;