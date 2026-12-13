import { Outlet } from "react-router-dom";
import Navbar from "../components/Reusable/Navbar";

function MainLayout() {
  return (
    <>
      <Navbar />

      <Outlet />
    </>
  );
}

export default MainLayout;