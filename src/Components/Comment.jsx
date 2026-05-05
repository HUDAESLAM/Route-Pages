import React, { useContext, useState } from "react";
import PostHeader from "./Card/PostHeader.jsx";
import { AuthContext } from "../context/AuthContext.jsx";
import { updateCommentApi, deleteCommentApi } from "../Services/commentService.js";

export default function Comment({ comment, postId, onUpdate }) {
  const { userData } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(comment.content);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // التأكد من أن المستخدم الحالي هو صاحب التعليق
  const isOwner = userData?._id === comment.commentCreator?._id;

  // دالة الحفظ (Update)
  const handleSave = async () => {
    if (!content.trim()) return;
    setLoading(true);
    const result = await updateCommentApi(comment._id, content, postId);
    setLoading(false);

    if (!result.error) {
      setIsEditing(false);
      onUpdate && onUpdate(); // تحديث البيانات في الكومبوننت الأب
    } else {
      alert("Failed to update: " + result.error);
    }
  };

  // دالة الحذف (Delete)
  const handleDelete = async () => {
    setLoading(true);
    const result = await deleteCommentApi(comment._id, postId);
    setLoading(false);

    if (!result.error) {
      onUpdate && onUpdate(); // تحديث البيانات في الكومبوننت الأب
    } else {
      alert("Failed to delete: " + result.error);
    }
    setShowDeleteModal(false);
  };

  return (
    <div className="p-5 bg-gray-100 -mx-3 -mb-3 relative border-b border-white">
      <div className="flex justify-between items-center">
        <div className="flex-1">
          <PostHeader
            photo={comment.commentCreator?.photo}
            name={comment.commentCreator?.name}
            date={comment.createdAt}
          />
        </div>

        {/* عرض القائمة فقط لصاحب الكومنت */}
        {isOwner && (
          <div className="relative">
            <button 
              onClick={() => setDropdownOpen(!dropdownOpen)} 
              className="p-2 hover:bg-gray-200 rounded-full transition-colors"
            >
              <svg
                className="w-6 h-6 cursor-pointer"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#b0b0b0"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx={12} cy={12} r={1} />
                <circle cx={19} cy={12} r={1} />
                <circle cx={5} cy={12} r={1} />
              </svg>
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-10 bg-white border rounded shadow-lg z-10 min-w-[140px] overflow-hidden">
                <button
                  className="w-full px-4 py-2 hover:bg-blue-50 text-left text-sm"
                  onClick={() => {
                    setIsEditing(true);
                    setDropdownOpen(false);
                  }}
                >
                  Edit Comment
                </button>
                <button
                  className="w-full px-4 py-2 hover:bg-red-50 text-red-600 text-left text-sm"
                  onClick={() => {
                    setShowDeleteModal(true);
                    setDropdownOpen(false);
                  }}
                >
                  Delete Comment
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-3 px-2">
        {isEditing ? (
          <div className="flex flex-col gap-2">
            <input
              className="w-full rounded border border-blue-400 px-3 py-2 outline-none shadow-sm"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              disabled={loading}
              autoFocus
            />
            <div className="flex gap-2 justify-end">
              <button
                className="bg-blue-600 text-white px-4 py-1 rounded text-sm hover:bg-blue-700 disabled:bg-gray-400"
                onClick={handleSave}
                disabled={loading}
              >
                {loading ? "Saving..." : "Save"}
              </button>
              <button
                className="bg-gray-300 px-4 py-1 rounded text-sm hover:bg-gray-400"
                onClick={() => {
                  setIsEditing(false);
                  setContent(comment.content);
                }}
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <p className="text-gray-700 leading-relaxed">{content}</p>
        )}
      </div>

      {/* مودال الحذف */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[9999]">
          <div className="bg-white p-6 rounded-lg shadow-2xl w-80 text-center scale-in-center">
            <h3 className="text-lg font-bold mb-2">Delete Comment?</h3>
            <p className="text-gray-600 mb-6 text-sm">This action cannot be undone.</p>
            <div className="flex justify-center gap-3">
              <button
                className="px-5 py-2 bg-red-600 text-white rounded hover:bg-red-700 font-medium"
                onClick={handleDelete}
                disabled={loading}
              >
                {loading ? "Deleting..." : "Delete"}
              </button>
              <button
                className="px-5 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 font-medium"
                onClick={() => setShowDeleteModal(false)}
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}