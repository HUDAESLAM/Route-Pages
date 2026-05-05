import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getFollowSuggestionsApi,
  toggleFollowApi,
} from "../Services/userDataService.js";
import userImage from "../assets/Profile_avatar_placeholder_large.png";
import { AuthContext } from "../context/AuthContext.jsx";
import toast from "react-hot-toast";

export default function SuggestedFriends() {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { userData } = useContext(AuthContext);

  useEffect(() => {
    (async () => {
      try {
        const res = await getFollowSuggestionsApi();

        if (res.success && res.data?.suggestions) {
          setSuggestions(res.data.suggestions);
        }
      } catch (error) {
        console.error("Error fetching suggestions:", error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleFollow = async (id) => {
  try {
    const res = await toggleFollowApi(id);

    if (res.message === "success" || res.success === true) {
      toast.success("Followed successfully!");
      setSuggestions((prev) => prev.filter((u) => u._id !== id));
    } else {
      toast.error(res.error || res.message || "Failed to follow");
    }
  } catch (error) {
    toast.error("Network error" ,error);
  }
};

  return <>
  <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 sticky top-20">
      <div className="flex justify-between items-center mb-5">
        <h4 className="font-bold text-gray-800 text-lg">Suggested Friends</h4>
        <span className="bg-blue-50 text-blue-600 text-xs font-bold px-2.5 py-1 rounded-full">
          {suggestions.length}
        </span>
      </div>

      <div className="flex flex-col gap-4">
        {loading ? (
          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-14 w-full bg-gray-100 animate-pulse rounded-xl"
              ></div>
            ))}
          </div>
        ) : suggestions.length > 0 ? (
          suggestions.slice(0, 5).map((user) => (
            <div
              key={user._id}
              className="flex items-center justify-between gap-2 p-1 hover:bg-gray-50 rounded-xl transition-all group"
            >
              <div className="flex items-center gap-3">
                {" "}
                <img
                  src={user.photo || userImage}
                  className="w-10 h-10 rounded-full object-cover border border-gray-100"
                  alt={user.name}
                  onError={(e) => {
                    e.target.src = userImage;
                  }}
                />
                <div className="flex flex-col overflow-hidden">
                  <span className="text-sm font-bold text-gray-800 truncate w-24">
                    {user.name}
                  </span>
                  <span className="text-[10px] text-gray-400 truncate">
                    @{user.username || "user"}
                  </span>
                </div>
              </div>

              <button
                onClick={() => handleFollow(user._id)}
                className="bg-[#E7F3FF] text-[#1877F2] px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-[#1877F2] hover:text-white transition-all active:scale-95 cursor-pointer"
              >
                Follow
              </button>
            </div>
          ))
        ) : (
          <p className="text-center text-sm text-gray-400 py-4">
            No new suggestions
          </p>
        )}
        {suggestions.length > 5 && (
          <Link
            to="/all-suggestions"
            className="text-blue-600 text-sm font-bold text-center mt-2  block"
          >
            See more suggestions
          </Link>
        )}
      </div>
    </div>
  </>
}
