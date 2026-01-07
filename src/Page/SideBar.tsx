import { useState } from "react";
import {
  Cart,
  DashboardLogo,
  Foot,
  Group,
  Logo,
  Message,
  Products,
  Sales,
  Settings,
  SignOut,
} from "../assets/Icons/Icons";
import { NavLink } from "react-router-dom";

const SideBar = ({ isSidebarOpen, setIsSidebarOpen, setIsOpen }: any) => {
  const sidebarItems = [
    {
      id: "dashboard",
      icon: DashboardLogo,
      label: "Dashboard",
      path: "/home/dashboard",
    },
    {
      id: "leaderboard",
      icon: Group,
      label: "Leaderboard",
      path: "/home/leaderboard",
    },
    { id: "order", icon: Cart, label: "Order", path: "/home/orders" },
    {
      id: "products",
      icon: Products,
      label: "Products",
      path: "/home/products",
    },
    { id: "sales", icon: Sales, label: "Sales Report", path: "/home/sales" },
    {
      id: "messages",
      icon: Message,
      label: "Messages",
      path: "/home/messages",
    },
    {
      id: "settings",
      icon: Settings,
      label: "Settings",
      path: "/home/settings",
    },
    { id: "signout", icon: SignOut, label: "Sign Out", path: "/home/logout" },
  ];

  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div
        className={`fixed lg:static z-50 h-screen bg-white transition-all duration-300 overflow-y-auto no-scrollbar ${
          isCollapsed ? "w-20" : "w-64"
        } ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="w-container mx-auto">
          <div className="flex flex-col justify-between h-screen">
            {/* TOP */}
            <div>
              <div className="flex justify-center items-center gap-2 mt-9 px-4">
                <div
                  className="flex items-center gap-2 cursor-pointer"
                  onClick={() => setIsCollapsed(!isCollapsed)}
                >
                  {Logo}
                </div>
                {!isCollapsed && (
                  <p className="logo-name text-blue-grey-900">Dabang</p>
                )}
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="lg:hidden text-2xl p-2 rounded-lg hover:bg-purple-100"
                >
                  <svg
                    fill="#000000"
                    width="28px"
                    height="28px"
                    viewBox="0 0 200 200"
                    data-name="Layer 1"
                    id="Layer_1"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <title />
                    <path d="M100,15a85,85,0,1,0,85,85A84.93,84.93,0,0,0,100,15Zm0,150a65,65,0,1,1,65-65A64.87,64.87,0,0,1,100,165ZM116.5,57.5a9.67,9.67,0,0,0-14,0L74,86a19.92,19.92,0,0,0,0,28.5L102.5,143a9.9,9.9,0,0,0,14-14l-28-29L117,71.5C120.5,68,120.5,61.5,116.5,57.5Z" />
                  </svg>
                </button>
              </div>

              {/* MENU */}

              <div className="my-8">
                {sidebarItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.id}
                      to={item.path}
                      className={({ isActive }) =>
                        `flex items-center gap-5 px-5 py-3 rounded-lg
                          ${isCollapsed ? "justify-center" : ""}${
                          isActive
                            ? "bg-primary-900 text-white"
                            : "text-blue-grey-700 hover:bg-blue-grey-100"
                        }   `
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            className={`w-6 h-6 ${
                              isActive
                                ? "text-white w-7 h-7 bg-primary-900 p-1 rounded"
                                : ""
                            }`}
                          />
                          {!isCollapsed && (
                            <p className="block font-medium">{item.label}</p>
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>

            {/* BOTTOM */}
            {!isCollapsed && (
              <div className="sidebar-3-component hidden lg:block mt-20 px-4">
                <div className="flex flex-col items-center gap-3 py-7">
                  {Foot}

                  <p className="text-white font-semibold text-xl ">
                    Dabang Pro
                  </p>

                  <p className="font-medium text-xs text-white w-36 text-center hidden lg:block">
                    Get access to all features on tetumbas
                  </p>

                  <div className="sidebar-3-getPro cursor-pointer font-semibold text-primary-900 text-center text-base bg-white px-6 py-2 rounded-lg hidden lg:block">
                    Get Pro
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default SideBar;
