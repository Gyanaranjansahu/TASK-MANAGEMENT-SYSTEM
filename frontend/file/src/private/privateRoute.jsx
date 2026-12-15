import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/authcontext.jsx";
import Loading from "../pages/Loading.jsx";

export default function PrivateRoute({ children }) {
  const { user, load } = useContext(AuthContext);

  if (load) {
    return <Loading />;
  }

  return user ? children : <Navigate to="/login" replace />;
}