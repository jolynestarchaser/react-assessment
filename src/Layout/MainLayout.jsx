import { Outlet } from "react-router-dom";
import Nav from "../pages/Nav";

const MainLayout = () => (
  <>
    <Nav />
    <div className="min-h-screen">
      <Outlet /> {/* ตรงนี้แหละที่ Home หรือหน้าอื่นๆ จะมาเสียบแทน*/}
    </div>
  </>
);

export default MainLayout;
