import {
  Down,
  DropDown,
  RedDot,
  Ring,
  Search,
  United,
} from "../assets/Icons/Icons";
import NavMan from "../assets/Images/NavMan.svg";

const Navbar = ({ setIsSidebarOpen }:any) => {
  return (
    <div>
      <div className="w-full my-5 px-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* LEFT SECTION */}

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:w-[65%]">
            <div className="flex gap-4 items-center">
              {/* Hamburger → only mobile */}

              <button
                className="lg:hidden text-3xl"
                onClick={() => setIsSidebarOpen((prev:any) => !prev)}
              >
                ☰
              </button>

              <p className="text-blue-grey-900 font-semibold text-2xl sm:text-3xl lg:text-4xl">
                Dashboard
              </p>
            </div>
            <div className="flex items-center bg-blue-grey-300 navbar-search w-full sm:w-80 px-3 py-2 rounded-lg">
              {Search}
              <input
                type="search"
                placeholder="Search here..."
                className="bg-transparent outline-none w-full ml-2"
              />
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="sm:flex hidden gap-4 sm:flex-row sm:items-center sm:justify-between lg:w-[35%]">
            {/* Language */}
            <div className="navbar-lang flex items-center gap-2">
              {United}
              <p className="text-sm">Eng(Us)</p>
              {DropDown}
            </div>

            {/* User */}
            <div className="navbar-last flex items-center gap-4">
              <div className="navbar-ring flex items-center justify-center">
                <div className="relative">
                  {Ring}
                  <div className="absolute -top-1.5 -right-1">{RedDot}</div>
                </div>
              </div>

              <img
                className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14"
                src={NavMan}
                alt=""
              />

              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <p className="text-blue-grey-900 text-sm sm:text-base">
                    Musfiq
                  </p>
                  {Down}
                </div>
                <p className="text-blue-grey-700 text-xs sm:text-sm">Admin</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
