import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../stores/authSlice";
import toast from "react-hot-toast";

export const useLogout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = async () => {
    dispatch(logout());
    navigate("/");
    toast.success("Logout Successful!");
  };
  return{
    handleLogout
  }
};
