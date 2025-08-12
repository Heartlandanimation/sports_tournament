import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom'; // Import routing components
import ProtectedRoute from './ProtectedRoute'; // ProtectedRoute component (to protect certain routes)
import LoginView from '../LoginView/Login/Login'; // Login page component
import LogoutView from '../LoginView/Logout'; // Logout page component

// Main routing component
export default function MainContent() {
  return (
    <main>
      <Routes>
        {}
        <Route path="/login" element={<Login />} /> {/* Login page */}
        <Route path="/logout" element={<Logout />} /> {/* Logout page */}

        {/* Protected Route: AddQuoteView */}
        <Route
          path="/addQuote"
          element={
            <ProtectedRoute> {/* Wrap the AddQuoteView in the ProtectedRoute */}
              <AddQuoteView />
            </ProtectedRoute>
          }
        />

        {/* Catch-all Route: Redirect to Home (/) if any unknown path is accessed */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </main>
  );
}
