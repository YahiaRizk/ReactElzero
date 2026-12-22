import { Outlet } from "react-router";
import Header from "./Header";
import AuthContext from "../../context/AuthContext";
import { useContext } from "react";

function SimpleLayout() {
  const { setLoggedUser } = useContext(AuthContext);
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
