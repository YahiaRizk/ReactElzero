import { Outlet } from "react-router";
import Header from "./Header";

function MasterLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default MasterLayout;
