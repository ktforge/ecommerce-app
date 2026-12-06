import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";

// header on top, current page underneath
function Layout() {
  return (
    <>
      <Header />
      <main>
        {/* whichever child route matches shows up here */}
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
