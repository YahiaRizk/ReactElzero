import { NavLink } from "react-router";
import useAuth from "../../hooks/useAuth";

function Navbar() {
  const { loggedUser, logoutUser } = useAuth();
  return (
    <nav className="site-nav">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/courses">Courses</NavLink>
      {loggedUser && <NavLink to="/users">Users</NavLink>}
      {loggedUser ? (
        <>
          {/* <span className="nav-user">Welcome, {loggedUser.firstName}</span> */}
          <NavLink to="/profile">Profile</NavLink>
          <button onClick={logoutUser}>Logout</button>
        </>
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
