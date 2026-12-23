import { useRef, useState } from "react";
import "./login.css";
import { Navigate, useLocation } from "react-router";
import useAuth from "../hooks/useAuth";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { loggedUser, loginUser } = useAuth();
  const location = useLocation();
  const usernameRef = useRef(null);
  const passwordRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (username.trim() === "") {
      setError("Username can't be empty.");
      usernameRef.current.focus();
      return;
    }
    if (password.trim() === "") {
      setError("Password can't be empty.");
      passwordRef.current.focus();
      return;
    }
    setIsLoading(true);
    fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Faild To Login");
        return res.json();
      })
      .then((data) => {
        const user = {
          id: data.id,
          firstName: data.firstName,
        };
        loginUser(user);
        setUsername("");
        setPassword("");
      })
      .catch((error) => setError(error.message))
      .finally(() => setIsLoading(false));
  }

  if (loggedUser) {
    const destination = location.state?.from || "/profile";
    return <Navigate to={destination} replace />;
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="login-heading">
          <h1>Welcome Back</h1>
          <p>Enter Your Details To Log In To Your Account.</p>
        </div>
        <div className="login-field">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            autoComplete="username"
            placeholder="Enter Your Username"
            value={username}
            ref={usernameRef}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>
        <div className="login-field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            autoComplete="current-password"
            placeholder="Enter Your Password"
            value={password}
            ref={passwordRef}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        {error && <p className="login-error">{error}</p>}
        <button className="login-button" type="submit" disabled={isLoading}>
          {isLoading ? `Loging to ${username}...` : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
