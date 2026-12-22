import { useState } from "react";
import "./login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loggedUser, setLoggedUser] = useState(() => {
    const savedUser = localStorage.getItem("userData");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (username.trim() === "" || password.trim() === "") {
      setError("Username and Password can't be empty.");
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
        localStorage.setItem("userData", JSON.stringify(user));
        setLoggedUser(user);
      })
      .catch((error) => setError(error.message))
      .finally(() => setIsLoading(false));
  }

  function logout() {
    localStorage.removeItem("userData");
    setUsername("");
    setPassword("");
    setError("");
    setLoggedUser(null);
  }

  if (loggedUser) {
    return (
      <div className="login-page">
        <div className="login-form">
          <div className="login-heading">
            <h1>Welcome Back {loggedUser.firstName}</h1>
            <p>You have been logged in</p>
          </div>
          <button onClick={logout}>Logout</button>
        </div>
      </div>
    );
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
