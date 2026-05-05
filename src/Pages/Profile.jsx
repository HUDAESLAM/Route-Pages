import React, { useEffect, useState, useContext, useRef } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import {
  getMyPostsApi,
  uploadPhotoApi,
  getBookmarksApi,
} from "../Services/profileService.js";
import PostCard from "../Components/PostCard.jsx";
import LoadingScreen from "../Components/LoadingScreen.jsx";
import toast from "react-hot-toast";
import { FaBookmark } from "react-icons/fa";
import { MdOutlineContactPage, MdEdit } from "react-icons/md";
import { CiMail } from "react-icons/ci";
import { TbPointFilled } from "react-icons/tb";
import { IoPersonSharp } from "react-icons/io5";

export default function Profile() {
  const [posts, setPosts] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [activeTab, setActiveTab] = useState("posts");
  const [loading, setLoading] = useState(true);
  const { userData, setUserData } = useContext(AuthContext);
  const fileInputRef = useRef(null);

  async function getProfileData() {
    if (!userData?._id) return;

    try {
      const [postsRes, bookmarksRes] = await Promise.all([
        getMyPostsApi(userData._id),
        getBookmarksApi(),
      ]);

      if (postsRes?.message === "success") {
        setPosts(postsRes.posts || postsRes.data?.posts || []);
      }
      if (bookmarksRes?.message === "success") {
        setBookmarks(
          bookmarksRes.bookmarks || bookmarksRes.data?.bookmarks || [],
        );
      }
    } catch (error) {
      console.error("Profile Data Error:", error);
    } finally {
      setLoading(false);
    }
  }

  const handleUploadPhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("photo", file);
    const toastId = toast.loading("Updating your photo...");

    try {
      const res = await uploadPhotoApi(formData);
      if (res.message === "success") {
        toast.success("Profile photo updated!", { id: toastId });
        setUserData({ ...userData, photo: res.user.photo });
      }
    } catch (err) {
      toast.error("Upload failed, try again.", { id: toastId } , err);
    }
  };

  useEffect(() => {
    if (userData?._id) {
      getProfileData();
    }
  }, [userData?._id]);

  if (loading && !posts.length) return <LoadingScreen />;

  return (
    <div className="min-h-screen bg-[#f0f2f5] pt-20 pb-20">
      <div className="max-w-6xl mx-auto space-y-6 px-4">
        <div className="bg-white rounded-[2rem] shadow-sm overflow-hidden border border-gray-100">
          <div className="h-44 bg-gradient-to-r from-[#0b1437] via-[#1a2b6d] to-[#4c84ff]"></div>

          <div className="px-10 pb-10">
            <div className="relative flex flex-col md:flex-row justify-between items-start">
              <div className="relative -mt-16">
                <div className="relative group w-32 h-32">
                  <img
                    src={userData?.photo}
                    className="w-full h-full rounded-full border-[6px] border-white object-cover shadow-md bg-white"
                    alt="profile"
                  />
                  <button
                    onClick={() => fileInputRef.current.click()}
                    className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all cursor-pointer text-white text-xl"
                  >
                    <MdEdit />
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleUploadPhoto}
                    className="hidden"
                    accept="image/*"
                  />
                </div>
                <div className="mt-4">
                  <h1 className="text-3xl font-bold  text-[#1b2559]">
                    {userData?.name}
                  </h1>
                  <p className="text-gray-400 text-sm font-medium ">
                    @{userData?.username}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-2 bg-[#f4f7fe] text-[#422afb] px-3 py-1.5 rounded-full text-xs font-bold border border-blue-100">
                    <IoPersonSharp /> Route Posts member
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                {[
                  { label: "FOLLOWERS", count: userData?.followersCount || 0 },
                  { label: "FOLLOWING", count: userData?.followingCount || 0 },
                  { label: "BOOKMARKS", count: bookmarks.length },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="bg-[#f4f7fe] p-5 rounded-2xl text-center min-w-[110px] border border-transparent hover:border-blue-100 transition-colors"
                  >
                    <p className="text-[10px] text-gray-400  mb-1 uppercase tracking-tighter">
                      {s.label}
                    </p>
                    <p className="text-2xl  text-[#1b2559]">
                      {s.count}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* About Box */}
              <div className="md:col-span-7 bg-[#f4f7fe]/50 p-8 rounded-[2rem] border border-gray-50 shadow-inner">
                <h3 className="text-sm  text-[#1b2559] mb-3 uppercase tracking-widest">
                  About
                </h3>
                <div className="space-y-5">
                  <div className="flex items-center gap-2 text-gray-600">
                    <div className="flex items-center justify-center  text-blue-500">
                      <CiMail className="text-lg" />
                    </div>
                    <span className="text-sm font-bold text-[#1b2559]">
                      {userData?.email}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <div className=" flex items-center justify-cente text-green-500">
                      <TbPointFilled className="text-lg" />
                    </div>
                    <span className="text-sm font-bold text-[#1b2559]">
                      Active on Route Posts
                    </span>
                  </div>
                </div>
              </div>

              {/* Counts Grid */}
              <div className="md:col-span-5 space-y-4">
                <div className="bg-[#eef2ff] p-6 rounded-2xl border border-blue-50 relative overflow-hidden group">
                  <p className="text-[10px]  text-blue-500 uppercase mb-1">
                    My Posts
                  </p>
                  <p className="text-4xl  text-blue-700">
                    {posts.length}
                  </p>
                  <div className="absolute -right-4 -bottom-4 text-blue-100 opacity-20 group-hover:scale-110 transition-transform">
                    <MdOutlineContactPage size={100} />
                  </div>
                </div>
                <div className="bg-[#f5f3ff] p-6 rounded-2xl border border-purple-50 relative overflow-hidden group">
                  <p className="text-[10px]  text-purple-500 uppercase mb-1">
                    Saved Posts
                  </p>
                  <p className="text-4xl  text-purple-700">
                    {bookmarks.length}
                  </p>
                  <div className="absolute -right-4 -bottom-4 text-purple-100 opacity-20 group-hover:scale-110 transition-transform">
                    <FaBookmark size={100} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- Tabs Bar --- */}
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="flex gap-2 bg-[#f4f7fe] p-1.5 rounded-xl">
            <button
              onClick={() => setActiveTab("posts")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm  transition-all cursor-pointer ${
                activeTab === "posts"
                  ? "bg-white text-[#422afb] shadow-sm"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <MdOutlineContactPage /> My Posts
            </button>
            <button
              onClick={() => setActiveTab("bookmarks")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm  transition-all cursor-pointer ${
                activeTab === "bookmarks"
                  ? "bg-white text-[#422afb] shadow-sm"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <FaBookmark /> Saved
            </button>
          </div>
          <span className="bg-[#f4f7fe] text-blue-600 text-[10px]  px-4 py-1.5 rounded-full shadow-inner">
            {activeTab === "posts" ? posts.length : bookmarks.length}
          </span>
        </div>

        {/* --- Feed Section --- */}
        <div className="space-y-6">
          {(activeTab === "posts" ? posts : bookmarks).length > 0 ? (
            (activeTab === "posts" ? posts : bookmarks).map((p) => (
              <PostCard key={p._id} post={p} callback={getProfileData} />
            ))
          ) : (
            <div className="bg-white p-24 rounded-[2rem] text-center border border-dashed border-gray-200">
              <div className="text-gray-300 text-5xl mb-4 flex justify-center">
                {activeTab === "posts" ? (
                  <MdOutlineContactPage />
                ) : (
                  <FaBookmark />
                )}
              </div>
              <p className="text-gray-400 font-bold">
                No {activeTab} available yet.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
