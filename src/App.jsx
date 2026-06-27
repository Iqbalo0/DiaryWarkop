import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Welcome from './pages/Welcome';
import MapExplore from './pages/MapExplore';
import WarkopDetailView from './pages/WarkopDetailView';
import AdminDashboard from './pages/AdminDashboard';
import AddWarkopView from './pages/AddWarkopView';

export default function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);

  // Check if user has seen welcome landing page before
  const hasSeenWelcome = localStorage.getItem('dw_welcome_seen');

  return (
    <HashRouter>
      <Routes>
        {/* Dynamic Entry Redirect based on welcome state */}
        <Route 
          path="/" 
          element={hasSeenWelcome ? <Navigate to="/explore" replace /> : <Navigate to="/welcome" replace />} 
        />
        
        {/* Pages mapping */}
        <Route 
          path="/welcome" 
          element={<Welcome />} 
        />
        
        <Route 
          path="/explore" 
          element={
            <MapExplore 
              isAdminMode={isAdminMode} 
              setIsAdminMode={setIsAdminMode} 
            />
          } 
        />
        
        <Route 
          path="/warkop/:id" 
          element={
            <WarkopDetailView 
              isAdminMode={isAdminMode} 
              setIsAdminMode={setIsAdminMode} 
            />
          } 
        />
        
        <Route 
          path="/admin" 
          element={
            <AdminDashboard 
              isAdminMode={isAdminMode} 
              setIsAdminMode={setIsAdminMode} 
            />
          } 
        />
        
        <Route 
          path="/admin/add" 
          element={
            <AddWarkopView 
              isAdminMode={isAdminMode} 
              setIsAdminMode={setIsAdminMode} 
            />
          } 
        />

        {/* Fallback redirect to explorer */}
        <Route path="*" element={<Navigate to="/explore" replace />} />
      </Routes>
    </HashRouter>
  );
}
