import { getAuthHeader } from "../utils/getAuthHeader";
import axios from "axios";
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});
api.interceptors.request.use(async (config) => {
  const authData = JSON.parse(localStorage.getItem("authData") || "{}");
  
  const accessToken = authData?.response?.accessToken;
  const refreshToken = authData?.response?.refreshToken;
  console.log("token", authData)
 const isTokenExpiringSoon = (accessToken, bufferSeconds = 300) => {
  try {
    const payload = JSON.parse(atob(accessToken.split(".")[1]));
    const exp = payload.exp * 1000; 
    return Date.now() > exp - bufferSeconds * 1000;
  } catch {
    return true;
  }
};

  // Proactively refresh if token is about to expire (e.g., within 5 minutes)
  if (accessToken && isTokenExpiringSoon(accessToken)) {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/users/api/refresh`,
        { refreshToken }, // backend expects this,
        { withCredentials: true }
      );

      accessToken = res.data.accessToken;

      // update storage
      authData.response.accessToken = accessToken;
      localStorage.setItem("authData", JSON.stringify(authData));
    } catch (err) {
      localStorage.removeItem("authData");
      window.location.href = "/login";
      return Promise.reject(err);
    }
  }

  // attach (new or existing) token
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
}
);

export default api;