
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Games from "./pages/Games";
import AddGame from "./pages/AddGame";
import Players from "./pages/Players";
import Leaderboard from "./pages/Leaderboard";
import Scores from "./pages/Scores";
import Profile from "./pages/Profile";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
        />

        <Route
          path="/games"
          element={<ProtectedRoute><Games /></ProtectedRoute>}
        />

        <Route
          path="/add-game"
          element={<ProtectedRoute><AddGame /></ProtectedRoute>}
        />

        <Route
          path="/players"
          element={<ProtectedRoute><Players /></ProtectedRoute>}
        />

        <Route
          path="/leaderboard"
          element={<ProtectedRoute><Leaderboard /></ProtectedRoute>}
        />

        <Route
          path="/scores"
          element={<ProtectedRoute><Scores /></ProtectedRoute>}
        />

        <Route
          path="/profile"
          element={<ProtectedRoute><Profile /></ProtectedRoute>}
        />

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
