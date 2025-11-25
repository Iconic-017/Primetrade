// src/auth/AuthSuccess.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from '../services/api'; // add at top

export default function AuthSuccess() {
  const nav = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (token) {
      // Save token
      localStorage.setItem("token", token);

      // Verify token validity before redirecting
      API.get('/auth/me')
        .then(() => {
          // Token is valid, go to dashboard
          nav("/", { replace: true });
        })
        .catch((err) => {
          console.error("Token verification failed:", err);
          // Token invalid or server error, go to login
          nav("/login", { replace: true });
        });
    } else {
      nav("/login", { replace: true });
    }
  }, [nav]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <h2 className="text-xl font-semibold text-gray-700">Completing sign in...</h2>
      </div>
    </div>
  );
}
