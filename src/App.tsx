
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";

// Our existing landing page
function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F1F3F1]">
      <div className="mx-auto overflow-hidden bg-background">
        <Navbar />
        <Hero />
        <Features />
        <Footer />
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<LandingPage />} />

        {/* Login page */}
        <Route path="/login" element={<Login />} />

        {/* Signup page */}
        <Route path="/signup" element={<Signup />} />

        {/* Dashboard page */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Redirect unknown URLs to the landing page */}
        <Route path="*" element={<Navigate to="/" />} />

        {/* to transaction page */}
        <Route path="/transactions" element={<Transactions />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
