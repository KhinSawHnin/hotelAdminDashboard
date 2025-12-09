export const getAuthHeader = () => {
  try {
    const authData = JSON.parse(localStorage.getItem("authData") || "{}");
    const token = authData?.response?.accessToken;;
// console.log("token",token)

    if (!token) {
      console.warn("No token found in localStorage");
      return {};
    }

    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  } catch (error) {
    console.error("getAuthHeader error:", error);
    return {};
  }
};

