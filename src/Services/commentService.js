import axios from "axios";
const baseURL = "https://route-posts.routemisr.com";

// export async function createCommentApi(commentContent, postId) {
//   try {
//     const { data } = await axios.post(
//       `${baseURL}/posts/${postId}/comments`,
//       { content: commentContent }, 
//       {
//         headers: {
//           token: localStorage.getItem("token"),
//         },
//       }
//     );
//     return data;
//   } catch (err) {
//     return { error: err.response?.data?.message || "Error" };
//   }
// }

// export async function updateCommentApi(commentId, content, postId) {
//   try {
//     const token = localStorage.getItem("token");
//     const { data } = await axios.put(
//       `${baseURL}/posts/${postId}/${commentId}`,
//       { content },
//       { headers: { token } },
//     );
//     return data;
//   } catch (error) {
//     return { error: error?.response?.data?.error || "Something went wrong." };
//   }
// }

// export async function deleteCommentApi(commentId, postId) {
//   try {
//     const token = localStorage.getItem("token");
//     const { data } = await axios.delete(
//       `${baseURL}/posts/${postId}/${commentId}`,
//       { headers: { token } },
//     );
//     return data;
//   } catch (error) {
//     return { error: error?.response?.data?.error || "Something went wrong." };
//   }
// }

const getAuthHeader = () => ({
  headers: { token: localStorage.getItem("token") }
});

export async function createCommentApi(commentContent, postId) {
  try {
    const { data } = await axios.post(
      `${baseURL}/comments`, 
      { content: commentContent, post: postId }, 
      getAuthHeader()
    );
    return data;
  } catch (err) {
    return { error: err.response?.data?.message || "Error creating comment" };
  }
}

export async function updateCommentApi(commentId, content) {
  try {
    const { data } = await axios.put(
      `${baseURL}/comments/${commentId}`,
      { content },
      getAuthHeader()
    );
    return data;
  } catch (error) {
    return { error: error?.response?.data?.message || "Update failed" };
  }
}

export async function deleteCommentApi(commentId) {
  try {
    const { data } = await axios.delete(
      `${baseURL}/comments/${commentId}`,
      getAuthHeader()
    );
    return data;
  } catch (error) {
    return { error: error?.response?.data?.message || "Delete failed" };
  }
}