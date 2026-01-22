import { Navigate } from "react-router-dom";
import { getToken } from "../utils/auth";

const PublicRoute = ({ children }) => {
  return getToken() ? <Navigate to="/" /> : children;
};

export default PublicRoute;
