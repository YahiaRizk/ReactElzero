import { Outlet } from "react-router";
import Footer from "./Footer";
import Header from "./Header";

function MasterLayout({ loggedUser }) {
  return (
    <>
      <Header loggedUser={loggedUser} />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default MasterLayout;
