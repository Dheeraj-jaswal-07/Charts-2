import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Page/Home";
import Login from "./Auth/Login";
import ProtectedRoute from "./Auth/ProtectedRoute";
import { ToastContainer } from "react-toastify";
import LoginProtected from "./Auth/LoginProtected";
import NotFound from "./Components/NotFound";
import ErrorBoundary from "./Auth/ErrorBoundary";
import LogOut from "./Components/LogOut";
import Hero from "./Page/Hero";
import ComingSoon from "./Components/ComingSoon";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Login Protected */}
          <Route element={<LoginProtected />}>
            <Route path="/" element={<Login />} />
          </Route>
          {/* Protected Route */}
          <Route element={<ProtectedRoute />}>
            <Route path="/home" element={<Home />}>
              <Route
                path="/home"
                element={
                  <ErrorBoundary key={'/home'}>
                    {" "}
                    <Hero />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/home/dashboard"
                element={
                   <ErrorBoundary key={'/home/dashboard'}>
                    {" "}
                    <Hero />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/home/leaderboard"
                element={
                   <ErrorBoundary key={'/home/leaderboard'}>
                    {" "}
                    <ComingSoon />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/home/orders"
                element={
                   <ErrorBoundary key={'/home/orders'}>
                    {" "}
                    <ComingSoon />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/home/products"
                element={
                   <ErrorBoundary key={'/home/products'}>
                    {" "}
                    <ComingSoon />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/home/sales"
                element={
                   <ErrorBoundary key={'/home/sales'}>
                    {" "}
                    <ComingSoon />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/home/messages"
                element={
                   <ErrorBoundary key={'/home/messages'}>
                    {" "}
                    <ComingSoon />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/home/settings"
                element={
                   <ErrorBoundary key={'/home/settings'}>
                    {" "}
                    <ComingSoon />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/home/logout"
                element={
                   <ErrorBoundary key={'/home/logout'}>
                    {" "}
                    <LogOut />
                  </ErrorBoundary>
                }
              />
            </Route>
          </Route>
          {/* Not Found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </>
  );
}

export default App;
