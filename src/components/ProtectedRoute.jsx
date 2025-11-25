// src/components/ProtectedRoute.jsx
import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import API from '../services/api'; // <-- must match your file path

export default function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [ok, setOk] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    console.log('ProtectedRoute token:', token);

    if (!token) {
      setOk(false);
      setLoading(false);
      return;
    }

    // API already attaches Authorization via interceptor
    API.get('/auth/me')
      .then(res => {
        console.log('auth/me response:', res.status, res.data);
        setOk(true);
      })
      .catch(err => {
        const status = err.response?.status;
        console.error('auth/me failed', status, err.response?.data || err.message);

        if (status === 401 || status === 403) {
          // invalid token -> remove and force login
          localStorage.removeItem('token');
          setOk(false);
        } else {
          // network/server error -> keep token (don't immediately wipe)
          setOk(false);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!ok) return <Navigate to="/login" replace />;
  return children;
}
