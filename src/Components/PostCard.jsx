import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import PostHeader from "./Card/PostHeader.jsx";
import PostUpdate from "./PostUpdate";
import PostBody from "./Card/PostBody.jsx";
import PostFooter from "./Card/PostFooter";
import Comment from "../Components/Comment.jsx";
import { createCommentApi } from "../Services/commentService.js";
import PostOptionsDropdown from "./PostOptionsDropdown.jsx";
import { deletePostApi } from "../Services/postServices.js";
import { Spinner } from "@heroui/react";

export default function PostCard({ post, commentLimit, callback }) {
  const { userData } = useContext(AuthContext);
  const [comments, setComments] = useState(post?.comments || []);
  const [editing, setEditing] = useState(false);
  const [newBody, setNewBody] = useState(post.body);
  const [newImage, setNewImage] = useState(null);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [commentContent, setCommentContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  async function handleDeletePost() {
    const response = await deletePostApi(post.id);
    if (!response.error) {
      callback?.();
      setDeleteModalOpen(false);
    } else {
      alert(response.error);
    }
  }

  const handleCommentUpdate = (updatedContent, commentId) => {
    if (updatedContent === null) {
      setComments((prev) => prev.filter((c) => c._id !== commentId));
    } else {
      setComments((prev) =>
        prev.map((c) =>
          c._id === commentId ? { ...c, content: updatedContent } : c,
        ),
      );
    }
  };

  return (
    <div className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5 overflow-hidden">
      <div className="w-full h-16 flex justify-between items-center">
        <PostHeader
          photo={post.user.photo}
          name={post.user.name}
          date={post.createdAt}
        />

        {userData?._id === post.user._id && (
          <PostOptionsDropdown
            postId={post._id}
            onEdit={() => setEditing(true)}
            onDelete={() => setDeleteModalOpen(true)}
          />
        )}
      </div>

      {editing ? (
        <PostUpdate
          post={post}
          newBody={newBody}
          setNewBody={setNewBody}
          newImage={newImage}
          setNewImage={setNewImage}
          setEditing={setEditing}
          updateLoading={updateLoading}
          callback={callback}
        />
      ) : (
        <PostBody body={post.body} image={post.image} />
      )}

      {deleteModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white  w-80 text-center p-10 rounded-2xl">
            <p className="mb-4 font-semibold text-gray-800">
              Are you sure to delete this Post?
            </p>
            <div className="flex justify-between gap-4">
              <button
                onClick={handleDeletePost}
                className="bg-red-600 text-white px-4 py-2 rounded-xl cursor-pointer"
              >
                Confirm
              </button>
              <button
                onClick={() => setDeleteModalOpen(false)}
                className="bg-gray-300 px-4 py-2 rounded-xl cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <PostFooter postId={post.id} commentNumber={post.comments?.length} />

      <div className="flex flex-col gap-3 mt-4 border-t border-gray-50 pt-4">
        {comments?.length > 0 &&
          comments
            .slice(0, commentLimit)
            .map((comment) => (
              <Comment
                key={comment._id}
                postUserId={post.user._id}
                comment={comment}
                postId={post._id}
                onUpdate={(content) =>
                  handleCommentUpdate(content, comment._id)
                }
              />
            ))}
      </div>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (commentContent.length < 2) return;
          setLoading(true);
          try {
            const response = await createCommentApi(commentContent, post.id);
            if (response.message) {
              setComments((prev) => [...prev, response.comment]);
              setCommentContent("");
            }
          } catch (err) {
            console.error(err);
          } finally {
            setLoading(false);
          }
        }}
        className="flex items-center gap-2 mt-4 bg-[#F0F2F5] rounded-full px-4 py-1"
      >
        <input
          value={commentContent}
          onChange={(e) => setCommentContent(e.target.value)}
          placeholder="Write a comment..."
          className="bg-transparent border-none focus:ring-0 flex-1 text-sm py-2"
        />
        <button
          type="submit"
          disabled={loading || commentContent.length < 2}
          className="text-[#1877F2] cursor-pointer text-sm hover:text-blue-800 border-none disabled:text-gray-400 "
        >
          {loading ? "..." : "Post"}
        </button>
      </form>

      {comments?.length > 0 &&
        comments.slice(0, commentLimit).map((comment) => {
          <Comment
            postUserId={post.user._id}
            comment={comment}
            key={comment._id}
            postId={post.user._id}
            onUpdate={(content) => handleCommentUpdate(content, comment._id)}
          />;
          if (!comment || !comment.user) return null;
        })}
    </div>
  );
}
