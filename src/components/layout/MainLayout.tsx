import NavBar from "../NavBar";
import Footer from "./Footer";
import { Outlet } from "react-router";
export default function MainLayout() {
  return (
    <>
      <NavBar />
      <Outlet />
      <Footer />
    </>
  );
}
