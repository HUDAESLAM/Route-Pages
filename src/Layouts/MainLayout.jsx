import React from "react";
import Navbar from "../Components/Navbar.jsx";
import { Outlet } from "react-router-dom";
import SidebarMenu from "../Components/SidebarMenu.jsx";
import SuggestedFriends from "../Components/SuggestedFriends.jsx";

export default function MainLayout() {
  return (
    <>
      <Navbar />
      <div className="bg-[#F0F2F5] min-h-screen">
        <div className="flex flex-row justify-between w-full max-w-[1280px] mx-auto pb-10 px-4 gap-4">
          <aside className="hidden lg:block w-[20%] sticky top-20 self-start">
            <SidebarMenu />
          </aside>

          <main className="w-full lg:w-[55%] flex flex-col">
            <Outlet />
          </main>

          <aside className="hidden md:block w-[25%] sticky top-20 self-start">
            <SuggestedFriends />
          </aside>
        </div>
      </div>
    </>
  );
}
