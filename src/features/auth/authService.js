import axios from "axios";

const API_URL = "https://dummyjson.com/auth/login";

const loginUser = async (userData) => {
  const response = await axios.post(API_URL, userData, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (response.data.accessToken) {
    localStorage.setItem("token", response.data.accessToken);
  }

  return response.data;
};

export default {
  loginUser,
};
