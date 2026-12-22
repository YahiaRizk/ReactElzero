import { useContext } from "react";
import { NavLink } from "react-router";
import AuthContext from "../../context/AuthContext";

function Navbar() {
  const { loggedUser } = useContext(AuthContext);
  return (
    <nav className="site-nav">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/courses">Courses</NavLink>
      <NavLink to="/users">Users</NavLink>
      {loggedUser ? (
        <span>Welcome, {loggedUser.firstName}</span>
      ) : (
        <>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Register</NavLink>
        </>
      )}
    </nav>
  );
}
export default Navbar;
