import React, { useState, useEffect, useRef } from "react";
import { FaRegEdit } from "react-icons/fa";
import { FaRegTrashCan, FaEllipsis, FaBookmark } from "react-icons/fa6";
import { toggleBookmark } from "../Services/userDataService";
import toast from "react-hot-toast";

export default function PostOptionsDropdown({ onEdit, onDelete, postId }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleSave = async () => {
    const res = await toggleBookmark(postId);
    if (res.message === "success") {
      toast.success("saved to bookmarks!");
      setDropdownOpen(false);
    } else {
      toast.error("Something went wrong");
    }
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <div
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className={`p-2 rounded-full cursor-pointer transition-all ${
          dropdownOpen
            ? "bg-gray-100 text-[#003594]"
            : "text-gray-400 hover:bg-gray-50 hover:text-gray-600"
        }`}
      >
        <FaEllipsis className="text-xl" />
      </div>

      {dropdownOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.1)] z-50 overflow-hidden animate-fadeIn">
          <button
            onClick={() => {
              onEdit();
              setDropdownOpen(false);
            }}
            className="w-full flex items-center gap-3 px-4 py-3 text-[#1b2559] text-sm font-bold hover:bg-gray-50 transition-colors border-b border-gray-50 cursor-pointer"
          >
            <FaRegEdit className="text-blue-500 text-lg" />
            Edit Post
          </button>

          <button
            onClick={() => {
              onDelete();
              setDropdownOpen(false);
            }}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-500 text-sm font-bold hover:bg-red-50 transition-colors cursor-pointer"
          >
            <FaRegTrashCan className="text-lg" />
            Delete Post
          </button>

          <hr className="text-gray-300" />

          <button
            className="w-full flex items-center gap-3 px-4 py-3 text-[#1b2559] text-sm font-bold hover:bg-gray-50 transition-colors border-b border-gray-50 cursor-pointer"
            onClick={() => {
              handleSave();
              setDropdownOpen(false);
            }}
          >
            <FaBookmark className="text-blue-600" />
            Save
          </button>
        </div>
      )}
    </div>
  );
}
