import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";
import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";

const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const Health = lazy(() => import("./pages/Health"));
const Skin = lazy(() => import("./pages/Skin"));
const Nutrition = lazy(() => import("./pages/Nutrition"));
const Mind = lazy(() => import("./pages/Mind"));
const Daily = lazy(() => import("./pages/Daily"));
const Saved = lazy(() => import("./pages/Saved"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  const location = useLocation();

  return (
    <Sidebar>
      <ErrorBoundary key={location.pathname}>
        <Suspense
          fallback={
            <p className="text-center text-gray-500 p-10">
              Loading page...
            </p>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/login" element={<Login />} />

            <Route path="/signup" element={<Signup />} />

            <Route
              path="/health"
              element={<ProtectedRoute><Health /></ProtectedRoute>}
            />

            <Route
              path="/skin"
              element={<ProtectedRoute><Skin /></ProtectedRoute>}
            />

            <Route
              path="/nutrition"
              element={<ProtectedRoute><Nutrition /></ProtectedRoute>}
            />

            <Route
              path="/mind"
              element={<ProtectedRoute><Mind /></ProtectedRoute>}
            />

            <Route
              path="/daily"
              element={<ProtectedRoute><Daily /></ProtectedRoute>}
            />

            <Route
              path="/saved"
              element={<ProtectedRoute><Saved /></ProtectedRoute>}
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </Sidebar>
  );
}

export default App;