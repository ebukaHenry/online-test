import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [user, setUser] = useState({
        fName:"",
        email:"",
        password:"",
        phone:"",
    });

    const api = axios.create({
        baseURL:import.meta.env.VITE_API_URL,
    });

    const [passwordValidation, setPasswordValidation] = useState({
    hasLetter: false,
    hasNumber: false,
    hasMinLength: false,
    });

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value,
        });

    if (e.target.name === "password") {
      const password = e.target.value;
      setPasswordValidation({
        hasLetter: /[A-Za-z]/.test(password),
        hasNumber: /\d/.test(password),
        hasMinLength: password.length >= 8,
      });
    }
    }

    const handleRegister = async(e) => {
        e.preventDefault();
        setError("");

        const {password} = user;

        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
        if (!passwordRegex.test(password)) {
              setError('Password must contain at least 8 characters, including letters and numbers.');
              return;
        } else {
           setError('');
        }
        try {
            const res = await api.post("/auth/register", user);
            navigate("/login");
        } catch (error) {
            setError(error.response?.data?.message || "Registration failed. Please try again.");
        }
        };
       
    

    return (
        <div className="flex flex-col justify-center items-center h-screen">
            <form onSubmit={handleRegister}
            className="shadow-lg border border-gray-300 p-6 rounded-lg w-full max-w-wd"
            >
                <h2 className="text-2xl font-semibold mb-4 text-center">Register</h2>

            <input
            type="text"
            placeholder="Enter first name"
            name="fName"
            value={user.fName} 
            onChange={handleChange}
            className="border border-gray-300 rounded-md px-3 py-2 w-full mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required/>

            <input
            type="text"
            placeholder="Enter phone"
            name="phone"
            value={user.phone} 
            onChange={handleChange}
            className="border border-gray-300 rounded-md px-3 py-2 w-full mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required/>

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
             <label htmlFor="name" className="block text-sm font-small mb-2">
              Enter a strong password
            </label>

        <ul className="text-sm mb-2">
          <li
            className={
              passwordValidation.hasLetter ? "text-green-600" : "text-red-500"
            }
          >
            {passwordValidation.hasLetter ? "✓" : "✗"} Contains at least one letter
          </li>
          <li
            className={
              passwordValidation.hasNumber ? "text-green-600" : "text-red-500"
            }
          >
            {passwordValidation.hasNumber ? "✓" : "✗"} Contains at least one number
          </li>
          <li
            className={
              passwordValidation.hasMinLength ? "text-green-600" : "text-red-500"
            }
          >
            {passwordValidation.hasMinLength ? "✓" : "✗"} Minimum 8 characters
          </li>
        </ul>
        
            <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-md mt-4 w-full max-w-sm"
            >
                Create account
            </button>
            <p className="text-sm text-gray-500 m-2 cursor-pointer hover:underline">
                <Link to="/login">Already have an account?</Link>
            </p>
            {error && <p className="text-red-500 mt-2">{error}</p>}
            </form>
        </div>
        
    );
    
}

export default Register;