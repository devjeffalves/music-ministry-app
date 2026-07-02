import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import MusiciansPage from "./pages/MusiciansPage";
import RepertoirePage from "./pages/RepertoirePage";
import SchedulePage from "./pages/SchedulesPage";
import ToneDetectorPage from "./pages/ToneDetectorPage";
import UsersPage from "./pages/UsersPage";
import MobileTabBar from "./components/layout/MobileTabBar";
import LoginPage from "./pages/LoginPage";
import { AuthProvider, useAuth } from "./contexts/AuthContext";

function AuthenticatedApp() {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] text-white">
        <p>Carregando...</p>
      </div>
    );
  }

  if (!currentUser) {
    return <LoginPage />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B0F19] via-[#1A1025] to-[#0B0F19] text-white">
      <div className="container mx-auto pb-20 md:pb-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/musicians" element={<MusiciansPage />} />
          <Route path="/repertoire" element={<RepertoirePage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/detector" element={<ToneDetectorPage />} />
          <Route path="/users" element={<UsersPage />} />
        </Routes>
      </div>
      <MobileTabBar />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AuthenticatedApp />
    </AuthProvider>
  );
}

export default App;
