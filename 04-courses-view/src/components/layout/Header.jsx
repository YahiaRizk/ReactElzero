import "./header.css";
import Navbar from "./Navbar";

function Header({ loggedUser }) {
  return (
    <header className="site-header">
      <div>
        <a className="site-logo" href="/">
          Elzero Web School
        </a>
      </div>

      <Navbar loggedUser={loggedUser} />
    </header>
  );
}
export default Header;
