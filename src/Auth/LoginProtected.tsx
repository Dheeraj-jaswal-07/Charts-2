
import { Navigate, Outlet } from 'react-router-dom';

const LoginProtected = () => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
 
  if (user?.email) {
    return <Navigate to="/home" />;
  }
 
  return <Outlet /> ;
};

export default LoginProtected