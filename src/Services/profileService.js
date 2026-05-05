import axios from "axios";
const baseURL = "https://route-posts.routemisr.com";
const token = localStorage.getItem("token");

export async function getMyPostsApi(userId) {
  if (typeof userId === "object") {
    userId = userId._id;
  }
  try {
    const { data } = await axios.get(`${baseURL}/users/${userId}/posts`, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
    console.log("My posts:", data);
    return data;
  } catch (err) {
    console.log("Error fetching my posts:", err.response?.data || err.message);
  }
}


export async function uploadPhotoApi(formData) {
  const { data } = await axios.put(`${baseURL}/users/upload-photo`, formData, {
    headers: { token }
  });
  return data;
}

export async function getBookmarksApi() {
  const { data } = await axios.get(`${baseURL}/users/bookmarks`, {
    headers: { token }
  });
  return data;
}