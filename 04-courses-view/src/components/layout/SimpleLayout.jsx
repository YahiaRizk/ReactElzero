import { Outlet } from "react-router";
import Header from "./Header";

function SimpleLayout({ setLoggedUser }) {
  return (
    <>
      <Header setLoggedUser={setLoggedUser} />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default SimpleLayout;
