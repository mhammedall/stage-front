import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';

const Signup: React.FC = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    num_tel: "",
    entreprise: ""
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.first_name) newErrors.first_name = "First name is required";
    if (!formData.last_name) newErrors.last_name = "Last name is required";

    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";

    if (!formData.username) newErrors.username = "Username is required";

    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    if (!formData.confirmPassword)
      newErrors.confirmPassword = "Please confirm your password";
    else if (formData.confirmPassword !== formData.password)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setErrors({});

    try {
      const response = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          first_name: formData.first_name,
          last_name: formData.last_name,
          email: formData.email,
          username: formData.username,
          password: formData.password,
          role: "user", 
          num_tel: formData.num_tel,
          entreprise: formData.entreprise
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors({ api: data.error || "Registration failed" });
      } else {
        Swal.fire({
          icon: 'success',
          title: 'Registration Successful!',
          text: 'Your account has been created successfully. You can now log in.',
          confirmButtonColor: '#4caf50'
        }).then(() => {
          navigate("/login");
        });
      }
    } catch (error) {
      setErrors({ api: "Something went wrong. Please try again." });
      console.error("Signup error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-8"
      style={{
        background: "linear-gradient(135deg, #0D47A1 0%, #1976D2 50%, #42A5F5 100%)",
        color: "white",
      }}
    >
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-6 sm:p-8 mx-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4 sm:mb-6 text-center">
          Create an account
        </h2>
        {errors.api && (
          <p className="bg-red-100 text-red-700 p-2 mb-4 rounded">{errors.api}</p>
        )}
        <form onSubmit={handleSubmit} noValidate>
          {}
          <div className="mb-3 sm:mb-4">
            <label htmlFor="first_name" className="block text-gray-700 font-semibold mb-1 sm:mb-2 text-sm sm:text-base">
              First Name
            </label>
            <input
              id="first_name"
              name="first_name"
              type="text"
              value={formData.first_name}
              onChange={handleChange}
              className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-md text-black focus:outline-none focus:ring-2 text-sm sm:text-base ${
                errors.first_name ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-600"
              }`}
              placeholder="John"
            />
            {errors.first_name && <p className="text-red-600 mt-1 text-xs sm:text-sm">{errors.first_name}</p>}
          </div>

          {}
          <div className="mb-3 sm:mb-4">
            <label htmlFor="last_name" className="block text-gray-700 font-semibold mb-1 sm:mb-2 text-sm sm:text-base">
              Last Name
            </label>
            <input
              id="last_name"
              name="last_name"
              type="text"
              value={formData.last_name}
              onChange={handleChange}
              className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-md text-black focus:outline-none focus:ring-2 text-sm sm:text-base ${
                errors.last_name ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-600"
              }`}
              placeholder="Doe"
            />
            {errors.last_name && <p className="text-red-600 mt-1 text-xs sm:text-sm">{errors.last_name}</p>}
          </div>

          {}
          <div className="mb-3 sm:mb-4">
            <label htmlFor="email" className="block text-gray-700 font-semibold mb-1 sm:mb-2 text-sm sm:text-base">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-md text-black focus:outline-none focus:ring-2 text-sm sm:text-base ${
                errors.email ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-600"
              }`}
              placeholder="you@example.com"
            />
            {errors.email && <p className="text-red-600 mt-1 text-xs sm:text-sm">{errors.email}</p>}
          </div>

          {}
          <div className="mb-3 sm:mb-4">
            <label htmlFor="username" className="block text-gray-700 font-semibold mb-1 sm:mb-2 text-sm sm:text-base">
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-md text-black focus:outline-none focus:ring-2 text-sm sm:text-base ${
                errors.username ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-600"
              }`}
              placeholder="johndoe123"
            />
            {errors.username && <p className="text-red-600 mt-1 text-xs sm:text-sm">{errors.username}</p>}
          </div>

          {}
          <div className="mb-3 sm:mb-4">
            <label htmlFor="password" className="block text-gray-700 font-semibold mb-1 sm:mb-2 text-sm sm:text-base">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-md text-black focus:outline-none focus:ring-2 text-sm sm:text-base ${
                errors.password ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-600"
              }`}
              placeholder="At least 6 characters"
            />
            {errors.password && <p className="text-red-600 mt-1 text-xs sm:text-sm">{errors.password}</p>}
          </div>

          {}
          <div className="mb-3 sm:mb-4">
            <label htmlFor="confirmPassword" className="block text-gray-700 font-semibold mb-1 sm:mb-2 text-sm sm:text-base">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-md text-black focus:outline-none focus:ring-2 text-sm sm:text-base ${
                errors.confirmPassword ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-600"
              }`}
              placeholder="Re-enter your password"
            />
            {errors.confirmPassword && <p className="text-red-600 mt-1 text-xs sm:text-sm">{errors.confirmPassword}</p>}
          </div>

          {}
          <div className="mb-3 sm:mb-4">
            <label htmlFor="num_tel" className="block text-gray-700 font-semibold mb-1 sm:mb-2 text-sm sm:text-base">
              Phone Number (Optional)
            </label>
            <input
              id="num_tel"
              name="num_tel"
              type="tel"
              value={formData.num_tel}
              onChange={handleChange}
              className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm sm:text-base"
              placeholder="+1 555-1234"
            />
          </div>

          {}
          <div className="mb-4 sm:mb-6">
            <label htmlFor="entreprise" className="block text-gray-700 font-semibold mb-1 sm:mb-2 text-sm sm:text-base">
              Company (Optional)
            </label>
            <input
              id="entreprise"
              name="entreprise"
              type="text"
              value={formData.entreprise}
              onChange={handleChange}
              className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm sm:text-base"
              placeholder="Company Name"
            />
          </div>

          {}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-800 to-blue-900 text-white font-semibold py-2 sm:py-3 rounded-lg shadow-lg hover:from-blue-900 hover:to-blue-800 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-700 focus:ring-opacity-50 text-sm sm:text-base"
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-4 sm:mt-6 text-center text-gray-200 text-xs sm:text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-300 hover:underline font-semibold">
            Log in
          </Link>
        </p>
        <p className="mt-2 text-center text-blue-300 text-xs">
          <Link to="/" className="hover:underline">
            Back to Home
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
