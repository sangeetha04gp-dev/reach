import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Navigation
import { Navbar } from './components/navigation/Navbar';

// Pages
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import HowItWorks from './pages/HowItWorks';
import SignUpPage from './pages/SignUpPage';
import VerificationNotice from './pages/VerifyNotice';
import VerificationSuccess from './pages/VerificationSuccessPage';
import LoginPage from './pages/LoginPage';
import CreatorDashboard from './pages/CreatorDashboard';
import BrandDashboard from './pages/BrandDashboard';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import CreatorOnboarding from './pages/onboarding/CreatorOnboarding';
import BrandOnboarding from './pages/onboarding/BrandOnboarding';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-[#FAF9F6] selection:bg-[#FF007A] selection:text-white">

          {/* Navbar remains persistent across all routes */}
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/creator-dashboard" element={<CreatorDashboard />} />
            <Route path="/brand-dashboard" element={<BrandDashboard />} />
            <Route path="/verification-success" element={<VerificationSuccess />} />
            <Route path="/verify-notice" element={<VerificationNotice />}></Route>
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/onboarding/creator" element={<CreatorOnboarding />} />
            <Route path="/onboarding/brand" element={<BrandOnboarding />} />
          </Routes>

        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;