import SideBar from "./SideBar";
import Hero from "./Hero";
import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";

const Home = () => {
  const [isOpen, setIsOpen] = useState(true); // 👈 untouched
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // 👈 NEW

  // 🔥 Responsive behaviour
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true); // Desktop → show
      } else {
        setIsSidebarOpen(false); // Mobile → hide
      }
    };

    handleResize(); // initial load
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex w-full h-screen overflow-hidden">
      <SideBar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        isOpen={isOpen} // existing
        setIsOpen={setIsOpen}
      />

      <div className="flex-1 overflow-y-auto bg-gray-100 px-2" >
        <Outlet
          context={{
            isSidebarOpen,
            setIsSidebarOpen,
          }}
        />{" "}
      </div>
    </div>
  );
};

export default Home;
