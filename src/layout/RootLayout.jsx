import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const RootLayout = () => {
  return (
    <div className="bg-primary w-full min-h-screen">
      <div className="lg:w-5xl lg:mx-auto xl:w-6xl px-4 py-3">
        <div>
          <Navbar />
        </div>
        <div className="md:px-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
export default RootLayout;
