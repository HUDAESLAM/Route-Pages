import React, { useEffect, useState } from "react";
import PostCard from "../Components/PostCard.jsx";
import { getAllPostsApi } from "../Services/postServices.js";
import LoadingScreen from "../Components/LoadingScreen.jsx";
import CreatePost from "../Components/CreatePost.jsx";

export default function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  

  async function getAllPosts() {
    const response = await getAllPostsApi();
    const finalPosts = response?.posts || response || [];
    setPosts(finalPosts);
    setLoading(false);
  }

  useEffect(() => {
    getAllPosts();
  }, []);

  return (
    <>
      <div className="w-full flex flex-col gap-6">
        <CreatePost callback={getAllPosts} />

        {loading ? (
          <LoadingScreen />
        ) : posts?.length > 0 ? (
          <div className="flex flex-col gap-5">
            {posts.map((post) => (
              <PostCard
                key={post?._id || post?.id}
                post={post}
                commentLimit={1}
                callback={getAllPosts}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white p-10 rounded-2xl text-center text-gray-400 font-bold">
            No posts yet. Be the first one!
          </div>
        )}
      </div>
    </>
  );
}
