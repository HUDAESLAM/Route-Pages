import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getSinglePost } from "../Services/postServices";
import PostCard from "../Components/PostCard.jsx";
import LoadingScreen from "../Components/LoadingScreen.jsx";

export default function PostDetails() {
  const [post, setPost] = useState(null);
  const [error, setError] = useState(null);
  let { id } = useParams();

  async function getPosts() {
    try {
      const response = await getSinglePost(id);
      console.log("Response:", response);
      if (response && response.message === "success") {
        setPost(response.data.post);
      } else {
        setError("Post not found");
      }
    } catch (err) {
      setError("Failed to load post");
      console.error(err);
    }
  }

  useEffect(() => {
    getPosts();
  }, [id]);

  return (
    <>
      <div className="w-4/6 mx-auto pt-20">
        {post ? (
          <PostCard
            post={post}
            postId={id}
            commentLimit={post.comments?.length || 0}
          />
        ) : (
          <LoadingScreen />
        )}
      </div>
    </>
  );
}
