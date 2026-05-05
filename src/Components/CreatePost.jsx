import { Button, Spinner } from "@heroui/react";
import { useState, useContext } from "react";
import { createPostApi } from "../Services/postServices.js";
import { AuthContext } from "../context/AuthContext.jsx";
import userImage from "../assets/Profile_avatar_placeholder_large.png";
import { IoSend } from "react-icons/io5";
import { FaImages } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function CreatePost({ callback }) {
  const { userData } = useContext(AuthContext);
  const [postBody, setPostBody] = useState("");
  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function CreatePost(e) {
    e.preventDefault();
    if (!postBody.trim() && !image) return;
    setLoading(true);
    const formData = new FormData();
    if (postBody) formData.append("body", postBody);
    if (image) formData.append("image", image);

    const response = await createPostApi(formData);
    if (response?.message) {
      await callback();
      setPostBody("");
      setImageUrl("");
      setImage(null);
    }

    setLoading(false);
  }

  function handleImage(e) {
    e.preventDefault();
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImageUrl(URL.createObjectURL(e.target.files[0]));
    }
    e.target.value = "";
  }

  console.log("Current User Data:", userData);

  return (
    <>
      <div className="bg-white rounded-2xl shadow-sm border mt-20  border-gray-100 p-5 relative overflow-hidden transition-all">
        <div className="flex items-center gap-3 mb-4 ">
          <Link to={"/profile"}>
            <img
              src={userData?.photo || userImage}
              className="w-11 h-11 rounded-full object-cover border border-gray-100"
            />
          </Link>
          <div className="flex flex-col">
            <Link className="hover:underline " to={'./profile'}>
              <span className="font-bold text-gray-700">
                {userData?.name ? userData.name.split(" ")[0] : "User"}
              </span>
            </Link>
            <span className="text-[10px] text-gray-400">Public</span>
          </div>
        </div>

        <form onSubmit={CreatePost}>
          <textarea
            value={postBody}
            onChange={(e) => setPostBody(e.target.value)}
            className="w-full bg-[#F0F2F5] rounded-xl p-4 resize-none border-none outline-focus focus:ring-1 focus:ring-blue-100 transition-all text-gray-700"
            rows={3}
            placeholder="What's on your mind?"
          ></textarea>

          {imageUrl && (
            <div className="relative my-3 rounded-xl overflow-hidden border border-gray-100">
              <img
                src={imageUrl}
                alt="preview"
                className="w-full object-cover max-h-80"
              />
              <button
                onClick={() => {
                  setImageUrl("");
                  setImage(null);
                }}
                className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1 hover:bg-black/70"
              ></button>
            </div>
          )}

          <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-50">
            <label className="flex items-center gap-2 cursor-pointer text-gray-500 font-bold hover:bg-gray-50 px-4 py-2 rounded-lg transition-all">
              <FaImages />
              <span className="text-sm"> Images</span>
              <input onChange={handleImage} type="file" className="hidden" />
            </label>

            <Button
              disabled={loading}
              color="primary"
              type="submit"
              className="font-bold px-8 rounded-xl shadow-blue-200 shadow-lg"
            >
              {loading ? (
                <Spinner size="sm" color="white" />
              ) : (
                <>
                  <IoSend className="text-lg" />
                  <span>Post</span>
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </>
  );
}
