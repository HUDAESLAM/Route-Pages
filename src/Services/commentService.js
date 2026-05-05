import axios from "axios";
const baseURL = "https://route-posts.routemisr.com";

export async function createCommentApi(commentContent, postId) {
  try {
    const { data } = await axios.post(
      `${baseURL}/posts/${postId}/comments`,
      {
        content: commentContent,
        post: postId,
      },
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      },
    );
    console.log(data);
    return data;
  } catch (err) {
    console.log(err);
  }
}

export async function updateCommentApi(commentId, content, postId) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.put(
      `${baseURL}/posts/${postId}/${commentId}`,
      { content },
      { headers: { token } },
    );
    return data;
  } catch (error) {
    return { error: error?.response?.data?.error || "Something went wrong." };
  }
}

export async function deleteCommentApi(commentId, postId) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.delete(
      `${baseURL}/posts/${postId}/${commentId}`,
      { headers: { token } },
    );
    return data;
  } catch (error) {
    return { error: error?.response?.data?.error || "Something went wrong." };
  }
}
