import axios from "axios";
const baseURL = "https://route-posts.routemisr.com";

export async function getAllPostsApi() {
  try {
    const { data } = await axios.get(
      `${baseURL}/posts`,
      {
        headers: {
        token : localStorage.getItem("token"),
        },
        params: {
          sort: "-createdAt",
        },
      }
    );
    console.log(data);
    return data.data.posts;
  } catch (err) {
    console.log("Error fetching posts:", err.response?.data || err.message);
    return [];
  }
}

export async function getSinglePost(postId) {
  try {
    const { data } = await axios.get(
      `${baseURL}/posts/${postId}`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    console.log(data);
    return data;
  } catch (err) {
    console.log(err);
  }
}

export async function createPostApi(formData) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.post(
      `${baseURL}/posts`,
      formData,
      {
        headers: {
          token: token,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    console.log(data);
    return data;
  } catch (err) {
    console.log(err.response?.data || err.message);
    return err;
  }
}


export async function updatePostApi(postId, body, image) {
  try {
    const token = localStorage.getItem("token");
    const formData = new FormData();
    formData.append("body", body);
    if (image) formData.append("image", image);

    const { data } = await axios.put(
      `${baseURL}/posts/${postId}`,
      formData,
      {
        headers: { token },
      }
    );
    return data;
  } catch (error) {
    return { error: error?.response?.data?.error || "Something went wrong." };
  }
}



export async function deletePostApi(postId) {
  try {
    const { data } = await axios.delete(
      `${baseURL}/posts/${postId}`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data;
  } catch (error) {
    return { error: error?.response?.data?.error || "Something went wrong." };
  }
}
