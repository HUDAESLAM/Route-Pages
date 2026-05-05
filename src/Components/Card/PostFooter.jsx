import React from "react";
import { Link } from "react-router-dom";
import { BiLike } from "react-icons/bi";
import { FaRegComment } from "react-icons/fa";
import { IoIosShareAlt } from "react-icons/io";

export default function PostFooter({ commentNumber, postId }) {
  return (
    <>
      <div className="w-full h-8 flex items-center px-3">

        <div className="w-full flex items-center justify-between">
          <Link className="text-sm"><BiLike  className="text-gray-500"/></Link>
          <p className="ml-3 text-gray-500">
            <Link className="flex gap-1 items-center text-sm" to={"/post-details/" + postId}><FaRegComment className="text-gray-500" /> {commentNumber} Comments</Link>
          </p>
        </div>
      </div>
      <div className="grid grid-cols-3 w-full px-1 pt-4">
        <button className="flex flex-row justify-center items-center w-full space-x-2 hover:text-blue-700">
          <BiLike  />
          <span className="font-semibold text-sm text-gray-600 cursor-pointer hover:text-blue-700">Like</span>
        </button>
        <Link to={"/post-details/" + postId}>
        <button className="flex flex-row justify-center items-center w-full space-x-2 hover:text-blue-700">
          <FaRegComment  />
          <span className="font-semibold text-sm text-gray-600 cursor-pointer hover:text-blue-700">Comment</span>
        </button>
        </Link>
        <button className="flex flex-row justify-center items-center w-full space-x-2 hover:text-blue-700">
          <IoIosShareAlt />
          <span className="font-semibold text-sm text-gray-600 cursor-pointer hover:text-blue-700">Share</span>
        </button>
      </div>
    </>
  );
}
