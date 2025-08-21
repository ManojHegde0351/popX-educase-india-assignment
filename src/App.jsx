import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Welcome from "./pages/Welcome.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Account from "./pages/Account.jsx";

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#F7F8F9]">
      <div className="w-full max-w-sm">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <Welcome />
                </PageTransition>
              }
            />
            <Route
              path="/login"
              element={
                <PageTransition>
                  <Login />
                </PageTransition>
              }
            />
            <Route
              path="/register"
              element={
                <PageTransition>
                  <Register />
                </PageTransition>
              }
            />
            <Route
              path="/account"
              element={
                <PageTransition>
                  <Account />
                </PageTransition>
              }
            />
          </Routes>
        </AnimatePresence>
      </div>
    </div>
  );
}

// Animation wrapper
function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}   // Start hidden + slightly right
      animate={{ opacity: 1, x: 0 }}    // Fade in & slide to center
      exit={{ opacity: 0, x: -50 }}     // Fade out & slide left
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="w-full h-full"
    >
      {children}
    </motion.div>
  );
}
