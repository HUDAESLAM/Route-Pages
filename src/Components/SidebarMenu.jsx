import React from "react";
import { NavLink } from "react-router-dom";
import { TiWorld } from "react-icons/ti";
import { MdFeed } from "react-icons/md";
import { BsStars } from "react-icons/bs";
import { FaBookmark } from "react-icons/fa";

export default function SidebarMenu() {
  const menuItems = [
    { name: "Feed", icon: <MdFeed />, path: "/" },
    { name: "My Posts", icon: <BsStars />, path: "/profile" },
    { name: "Saved", icon: <FaBookmark />, path: "/saved" },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-3 flex flex-col gap-1">
      {menuItems.map((item, index) => (
        <NavLink
          key={index}
          to={item.path}
          className={({ isActive }) =>
            `flex items-center gap-4 px-4 py-3 rounded-xl font-bold transition-all duration-200 group ${
              isActive
                ? "bg-[#E7F3FF] text-[#1877F2]"
                : "text-[#65676b] hover:bg-gray-100"
            }`
          }
        >
          <span>{item.icon}</span>
          
          <span className="text-sm">{item.name}</span>
          
          <div className="ml-auto w-1 h-4 rounded-full bg-[#1877F2] opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </NavLink>
      ))}


    </div>
  );
}