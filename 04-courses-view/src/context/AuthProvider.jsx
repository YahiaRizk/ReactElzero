import { useState } from "react";
import AuthContext from "./AuthContext";

function AuthProvider({ children }) {
  const [loggedUser, setLoggedUser] = useState(() => {
    const savedUser = localStorage.getItem("userData");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  return (
    <AuthContext.Provider value={{ loggedUser, setLoggedUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
