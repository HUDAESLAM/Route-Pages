import axios from "axios";
const baseUrl = "https://route-posts.routemisr.com/";

export async function sendRegisterData(userData) {
  try {
    let { data } = await axios.post(`${baseUrl}/users/signup`, userData);
    console.log(data);
    return data;
  } catch (error) {
    const errorMsg =
      error?.response?.data?.error || "Something went wrong. Please try again.";
    return { error: errorMsg };
  }
}

export async function sendLoginData(userData) {
  try {
    let { data } = await axios.post(`${baseUrl}/users/signin`, userData);
    console.log(data);
    return data;
  } catch (error) {
    const errorMsg =
      error?.response?.data?.error || "Something went wrong. Please try again.";
    return { error: errorMsg };
  }
}

export async function sendUserDataApi() {
  try {
    let { data } = await axios.get(`${baseUrl}/users/profile-data`, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
    console.log(data);
    return data;
  } catch (error) {
    const errorMsg =
      error?.response?.data?.error || "Something went wrong. Please try again.";
    return { error: errorMsg };
  }
}

export async function changePasswordApi({ password, newPassword }) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.patch(
      `${baseUrl}/users/change-password`,
      { password, newPassword },
      {
        headers: {
          token: token,
        },
      },
    );
    return data;
  } catch (error) {
    return {
      error:
        error?.response?.data?.error ||
        "Something went wrong. Please try again.",
    };
  }
}

export async function uploadProfilePhotoApi(photoFile) {
  try {
    const token = localStorage.getItem("token");
    const formData = new FormData();
    formData.append("photo", photoFile);

    const { data } = await axios.put(
      `${baseUrl}/users/upload-photo`,
      formData,
      {
        headers: {
          token: token,
          "Content-Type": "multipart/form-data",
        },
      },
    );

    return data;
  } catch (error) {
    return {
      error:
        error?.response?.data?.error ||
        "Something went wrong. Please try again.",
    };
  }
}
