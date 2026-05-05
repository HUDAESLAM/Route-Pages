import axios from "axios";
const baseURL = "https://route-posts.routemisr.com";

export async function getMyProfileApi() {
  try {
    const { data } = await axios.get(`${baseURL}/users/profile-data`, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
    return data;
  } catch (err) {
    console.log("Error fetching my profile:", err);
  }
}

export async function getFollowSuggestionsApi() {
  const token = localStorage.getItem("token");

  try {
    const { data } = await axios.get(`${baseURL}/users/suggestions?limit=10`, {
      headers: { token },
    });
    return data;
  } catch (error) {
    return {
      error: error.response?.data?.message || "Error fetching suggestions",
    };
  }
}

export async function toggleFollowApi(userId) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.put(
      `${baseURL}/users/${userId}/follow`,
      null,
      {
        headers: {
          token: token,
        },
      },
    );
    return data;
  } catch (error) {
    console.error("Follow Error:", error.response?.data);
    return {
      error: error.response?.data?.message || "Something went wrong",
      success: false,
    };
  }
}

export async function getNotfications() {
  const token = localStorage.getItem("token");
  try {
    const { data } = await axios.get(`${baseURL}/notifications`, {
      params: { unread: false, page: 1, limit: 10 },
      headers: {
        Authorization: `Bearer ${token}`,
        token: token,
      },
    });
    return data;
  } catch (error) {
    console.error("Fetch Error:", error.response?.data);
    return { success: false };
  }
}

export async function getUnreadCount() {
  const token = localStorage.getItem("token");
  try {
    const { data } = await axios.get(`${baseURL}/notifications/unread-count`, {
      headers: { Authorization: `Bearer ${token}`, token: token },
    });
    return data;
  } catch (error) {
    return { success: false, error };
  }
}

export async function markAsRead(notificationId) {
  const token = localStorage.getItem("token");
  try {
    const { data } = await axios.patch(
      `${baseURL}/notifications/${notificationId}/read`,
      {},
      {
        headers: { Authorization: `Bearer ${token}`, token: token },
      },
    );
    return data;
  } catch (error) {
    return { success: false, error };
  }
}

export async function markAllAsReadApi() {
  const token = localStorage.getItem("token");
  try {
    const { data } = await axios.patch(
      `${baseURL}/notifications/read-all`,
      {},
      {
        headers: { Authorization: `Bearer ${token}`, token: token },
      },
    );
    return data;
  } catch (error) {
    return { success: false, error };
  }
}

export async function toggleBookmark(postId) {
  const token = localStorage.getItem("token");
  try {
    const { data } = await axios.put(
      `${baseURL}/posts/${postId}/bookmark`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return data;
  } catch (error) {
    console.log(error);
    console.error("Bookmark Error:", error.response?.data);
    return error.response?.data;
  }
}

export async function getBookmark() {
  const token = localStorage.getItem("token");
  try {
    const { data } = await axios.get(`${baseURL}/users/bookmarks`, {
      headers: {
        token: token,
      },
    });
    return data;
  } catch (error) {
    console.error("Error fetching bookmarks:", error.response?.data);
    return error.response?.data;
  }
}
