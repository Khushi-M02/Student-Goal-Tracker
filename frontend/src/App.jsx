import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddGoal from "./pages/AddGoal";
import MyGoals from "./pages/MyGoals";
import EditGoal from "./pages/EditGoal";
import Profile from "./pages/Profile";
import Achievements from "./pages/Achievements";
import CalendarView from "./components/Calendar";

import "./App.css";

function ProtectedRoute({ children }) {
    const token = localStorage.getItem("token");

    return token ? children : <Navigate to="/login" replace />;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/add-goal"
                    element={
                        <ProtectedRoute>
                            <AddGoal />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-goals"
                    element={
                        <ProtectedRoute>
                            <MyGoals />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/edit-goal/:id"
                    element={
                        <ProtectedRoute>
                            <EditGoal />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/calendar"
                    element={
                        <ProtectedRoute>
                            <CalendarView />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/achievements"
                    element={
                        <ProtectedRoute>
                            <Achievements />
                        </ProtectedRoute>
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
