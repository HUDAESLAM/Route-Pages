import {
  Navbar as HeroNavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Avatar,
} from "@heroui/react";
import { useContext, useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";
import {
  IoChevronDownOutline,
  IoLogOutOutline,
  IoLockClosedOutline,
} from "react-icons/io5";
import userImage from "../assets/Profile_avatar_placeholder_large.png";
import {
  IoPersonOutline,
  IoHomeOutline,
  IoNotifications,
} from "react-icons/io5";
import { getUnreadCount } from "../Services/userDataService.js";

export default function App() {
  const navigate = useNavigate();

  const { isLoggedIn, setIsLoggedIn, userData, setUserData } =
    useContext(AuthContext);
  const [unreadCount, setUnreadCount] = useState(0);
  function logOut() {
    localStorage.removeItem("token");
    setIsLoggedIn(null);
    setUserData(null);
    navigate("/login");
  }

  useEffect(() => {
    if (isLoggedIn) {
      const fetchCount = async () => {
        const res = await getUnreadCount();
        if (res?.success) {
          setUnreadCount(res.unreadCount);
        }
      };
      fetchCount();
      const interval = setInterval(fetchCount, 1200000);
      return () => clearInterval(interval);
    }
  }, [isLoggedIn]);

  return (
    <>
      <HeroNavbar
        isBordered
        className="bg-white/80 backdrop-blur-md fixed top-0 z-50"
      >
        <NavbarBrand className="cursor-pointer" onClick={() => navigate("/")}>
          <div className="bg-blue-900 text-white px-2 py-3 rounded-lg mr-2 font-bold text-xs">
            ROUTE
          </div>
          <p className="font-bold text-blue-900 hidden sm:block">Route Posts</p>
        </NavbarBrand>

        {isLoggedIn && (
          <NavbarContent className="hidden md:flex gap-8 " justify="center">
            <NavbarItem>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-600 flex items-center gap-1 font-bold"
                    : "text-gray-500 flex items-center gap-1 font-medium"
                }
              >
                <IoHomeOutline /> Feed
              </NavLink>
            </NavbarItem>
            <NavbarItem>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-600 flex items-center gap-1 font-bold"
                    : "text-gray-500 flex items-center gap-1 font-medium"
                }
              >
                <IoPersonOutline /> Profile
              </NavLink>
            </NavbarItem>
            <NavbarItem>
              <NavLink
                to="/notifications"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-600 flex items-center gap-1 font-bold"
                    : "text-gray-500 flex items-center gap-1 font-medium"
                }
              >
                <div className="relative">
                  <IoNotifications className="text-xl" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </div>
                Notifications
              </NavLink>
            </NavbarItem>
          </NavbarContent>
        )}

        <NavbarContent justify="end">
          {!isLoggedIn ? (
            <>
              <NavbarItem>
                <NavLink to="/login" className="text-gray-600 font-bold">
                  Login
                </NavLink>
              </NavbarItem>
              <NavbarItem>
                <button
                  onClick={() => navigate("/register")}
                  className="bg-blue-600 text-white px-4 py-2 rounded-xl font-bold"
                >
                  SignUp
                </button>
              </NavbarItem>
            </>
          ) : (
            <Dropdown
              placement="bottom-end"
              className="p-0 border border-gray-100"
            >
              <DropdownTrigger>
                <div className="flex items-center gap-2 bg-gray-100/50 p-1.5 pr-3 rounded-full cursor-pointer hover:bg-gray-200/50 transition-all">
                  <Avatar
                    isBordered
                    as="button"
                    className="transition-transform w-8 h-8"
                    src={userData?.photo || userImage}
                  />
                  <span className="text-sm font-bold text-gray-700 hidden sm:block">
                    {userData?.name?.split(" ")[0]}
                  </span>
                  <IoChevronDownOutline className="text-gray-400" />
                </div>
              </DropdownTrigger>

              <DropdownMenu aria-label="Profile Actions" variant="flat">
                <DropdownItem
                  key="profile_info"
                  className="h-14 gap-2 opacity-100"
                >
                  <div className="flex items-center gap-3">
                    <Avatar src={userData?.photo || userImage} size="sm" />
                    <div className="flex flex-col">
                      <p className="font-bold text-sm">{userData?.name}</p>
                      <p className="text-xs text-gray-400">{userData?.email}</p>
                    </div>
                  </div>
                </DropdownItem>

                <DropdownItem
                  key="change_password"
                  startContent={<IoLockClosedOutline className="text-xl" />}
                >
                  Change Password
                </DropdownItem>

                <DropdownItem
                  key="logout"
                  color="danger"
                  className="text-danger"
                  startContent={<IoLogOutOutline className="text-xl" />}
                  onClick={logOut}
                >
                  Sign Out
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          )}
        </NavbarContent>
      </HeroNavbar>
    </>
  );
}
