import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { firebaseConfig } from "./config";
import { auth } from "./firebase";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Player from "./pages/Player/Player";

const App = () => {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    // DEBUG 1: Check if Firebase config loaded from .env
    console.log("FIREBASE CONFIG:", firebaseConfig);

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      // DEBUG 2: Firebase auth response
      console.log("USER FROM FIREBASE:", currentUser);

      setUser(currentUser);
      setInitializing(false);

      if (currentUser) {
        navigate("/");
      } else {
        navigate("/login");
      }
    });

    return () => unsubscribe();
  }, []);

  // Optional loading screen while Firebase initializes
  if (initializing) {
    return (
      <div
        style={{
          background: "black",
          height: "100vh",
          width: "100vw",
        }}
      ></div>
    );
  }

  return (
    <div>
      <ToastContainer theme="dark" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/player/:id" element={<Player />} />
      </Routes>
    </div>
  );
};

export default App;
