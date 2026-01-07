import { Navigate, Outlet } from "react-router-dom";
 
const ProtectedRoute = ( ) => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
 
  if (!user?.email) {
    return <Navigate to="/" />;
  }
 
  return <Outlet /> ;
};
 
export default ProtectedRoute;