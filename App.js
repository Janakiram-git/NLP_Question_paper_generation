import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Components/Assets/LoginRegister/Login";
import Profile from "./Components/profile/profile";
import Dashboard from "./Components/dashboard/Dashboard";
import Navbar from "./Components/Navbar";
import LandingPage from "./Components/LandingPage";
import AboutPage from "./Components/AboutPage";
import ContactPage from "./Components/ContactPage";
import { ToastContainer } from "react-toastify";
import { useEffect, useState } from "react";
import { auth } from "./Components/Assets/LoginRegister/firebase";
import SignwithGoogle from "./Components/Assets/LoginRegister/signwithgoogle";
import "./GlobalUI.css";

function App() {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  return (
    <BrowserRouter>
      <div className="main-app-container">
        <Navbar user={user} />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
          <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
          <Route path="/signwithgoogle" element={<SignwithGoogle />} />
        </Routes>
        <ToastContainer />
      </div>
    </BrowserRouter>
  );
}

export default App;
