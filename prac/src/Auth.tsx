import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";

type AuthProps = {
  children: ReactNode;
};

const Auth = ({ children }: AuthProps) => {
  const token = localStorage.getItem("token");

  if (!token || token === "undefined" || token === "null") {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default Auth;