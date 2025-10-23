import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Login() {
    const [error, setError] = useState("");
    const [user, setUser] = useState({
        email:"",
        password:"",
    });

    const api = axios.create({
        baseURL:import.meta.env.VITE_API_URL,
    });

    function handleChange(e) {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const res = await api.post("/login", user);
            /*navigate*/
        } catch (err) {
            setError(err.response?.data?.message || "Login failed. Please try again.");
        }
        
    }
    
    return (
        <div className="flex flex-col justify-center items-center h-screen">
            <form onSubmit={handleLogin}
            className="shadow-lg border border-gray-300 p-6 rounded-lg w-full max-w-wd"
            >
                <h2 className="text-2xl font-semibold mb-4 text-center">Login</h2>

            <input
            type="email"
            placeholder="Enter email"
            name="email"
            value={user.email} 
            onChange={handleChange}
            className="border border-gray-300 rounded-md px-3 py-2 w-full mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required/>

            <input
            type="password"
            placeholder="Password" 
            name="password"
            value={user.password}
            onChange={handleChange}
            className="border border-gray-300 rounded-md px-3 py-2 w-full mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required/>

            <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md mt-4 w-full max-w-sm">
                Log In
            </button>
            <p className="text-sm text-gray-500 m-2 cursor-pointer hover:underline">
               <Link to="/forgot-password">Forgotten password?</Link> 
            </p>
            <hr className="border-t-2 border-blue-500 mb-4"/>
            <Link
            to="/register"
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-md mt-4 w-full max-w-sm"
            >
                Create account
            </Link>
            {error && <p className="text-red-500 mt-2">{error}</p>}
            </form>
        </div>
        
    );
}

export default Login;