import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getFollowSuggestionsApi,
  toggleFollowApi,
} from "../Services/userDataService.js";
import userImage from "../assets/Profile_avatar_placeholder_large.png";
import { Button, Input } from "@heroui/react"; // استخدمي المكتبة اللي شغالة بيها
import {
  IoArrowBack,
  IoSearchOutline,
  IoPersonAddOutline,
} from "react-icons/io5";
import { FaUsers } from "react-icons/fa";

export default function AllSuggestions() {
  const [suggestions, setSuggestions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const res = await getFollowSuggestionsApi();
      if (res.success) {
        setSuggestions(res.data.suggestions || []);
      }
      setLoading(false);
    })();
  }, []);

  const handleFollow = async (id) => {
    const res = await toggleFollowApi(id);
    if (res.success || res.message === "success") {
      setSuggestions((prev) => prev.filter((u) => u._id !== id));
    }
  };

  const filteredUsers = suggestions.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="container mx-auto p-4 mt-20 max-w-5xl">
      <Button
        onClick={() => navigate("/")}
        className="mb-6 bg-[#002D74] text-white font-bold rounded-full px-6 flex items-center gap-2"
      >
        <IoArrowBack /> Back to feed
      </Button>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-7">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <FaUsers className="text-blue-700 text-2xl" />
            <h1 className="text-2xl font-extrabold text-gray-800">
              All Suggested Friends
            </h1>
          </div>
          <span className="bg-gray-100 text-gray-500 px-4 py-1 rounded-full font-bold text-sm">
            {filteredUsers.length}
          </span>
        </div>

        <div className="mb-10">
          <Input
            placeholder="Search by name or username..."
            variant="bordered"
            radius="lg"
            startContent={<IoSearchOutline className="text-gray-400 text-xl" />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>

        {loading ? (
          <p className="text-center py-10 text-gray-400">
            Loading suggestions...
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredUsers.map((user) => (
              <div
                key={user._id}
                className="flex items-center justify-between p-5 rounded-2xl border border-gray-50 hover:shadow-md transition-all bg-white"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={user.photo || userImage}
                    className="w-14 h-14 rounded-full object-cover shadow-sm"
                    alt={user.name}
                  />
                  <div className="flex flex-col">
                    <span className="font-bold text-gray-800 text-lg">
                      {user.name}
                    </span>
                    <span className="text-sm text-gray-400">
                      @{user.username}
                    </span>
                    <div className="flex items-center gap-1 mt-1 text-gray-400 text-xs">
                      <i className="fa-solid fa-user text-[10px]"></i>
                      <span>{user.followersCount || 0} followers</span>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => handleFollow(user._id)}
                  variant="bordered"
                  className="border-blue-700 text-blue-700 font-bold rounded-xl hover:bg-blue-700 hover:text-white transition-all flex items-center gap-2"
                >
                  <IoPersonAddOutline /> Follow
                </Button>
              </div>
            ))}
          </div>
        )}

        {!loading && filteredUsers.length === 0 && (
          <div className="text-center py-20 text-gray-400 font-medium">
            No suggestions found matching your search.
          </div>
        )}
      </div>
    </div>
  );
}
