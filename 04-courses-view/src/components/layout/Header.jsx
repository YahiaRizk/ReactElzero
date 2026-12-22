import { useContext } from "react";
import "./header.css";
import Navbar from "./Navbar";

function Header() {
  return (
    <header className="site-header">
      <div>
        <a className="site-logo" href="/">
          Elzero Web School
        </a>
      </div>

      <Navbar />
    </header>
  );
}
export default Header;
