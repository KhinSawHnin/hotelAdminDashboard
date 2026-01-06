import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchStaff,
  fetchStaffById,
  toggleStaffEnabled,
  updateChangePassword,
} from "../../stores/staffSlice";
import toast from "react-hot-toast";
import { usePopup } from "../../common/hooks/usePopup";
import { useForm } from "react-hook-form";
import { jwtDecode } from "jwt-decode";

export const useStaffDetail = (onSuccess) => {
  const { id } = useParams();
  const dispatch = useDispatch();
const dropdownRef = useRef(null);
const navigate=useNavigate();
  const changePasswordPopup = usePopup();

  const currentStaff = useSelector((state) => state.staff?.currentStaff);
  const authData = JSON.parse(localStorage.getItem("authData") || "{}");


// console.log("current",currentStaff)
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSending, setIsSending] = useState(false);
 

  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const toggleShowNewPassword = () => {
    setShowNewPassword((prev) => !prev);
  };

  const toggleShowConfirmPassword = () => {
    setShowConfirmPassword((prev) => !prev);
  };

  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm();

 useEffect(() => {
  if (id) {
    dispatch(fetchStaffById(id));
  }
}, [id, dispatch]);



  // update toggled state after staff is fetched
  useEffect(() => {
    if (currentStaff) {
      setToggled(currentStaff.enabled);
    }
  }, [currentStaff]);

  const [toggled, setToggled] = useState(false);

  const handleToggleEnable = async () => {
    if (!currentStaff) return;
    try {
      const updatedStaffEnable = await dispatch(
        toggleStaffEnabled({
          id: currentStaff.id,
          enabled: currentStaff.enabled,
        })
      ).unwrap();
      setToggled(updatedStaffEnable.enabled);
      // await dispatch(fetchStaffById(id));
      //  console.log("updatedStaffEnable",updatedStaffEnable)
      toast.success(updatedStaffEnable.message);
     navigate("/dashboard/staff")
    } catch (err) {
      console.error("Error toggling enabled:", err);
    }
  };

  const handleChangePasswordPopup = (id) => {
    changePasswordPopup.open(id);
  };
  const handleChangePasswordCancel = () => {
    changePasswordPopup.close();
  };

  //to change password

  const handleChangePassword = async (data) => {
    try {
      setIsSending(true);
      const token = authData.response?.accessToken;
      
      let decoded;
      
        decoded = jwtDecode(token);
      
      const userId = decoded?.id;
      // console.log("userId", userId);

      const passwordData = {
        oldPassword: data.oldPassword,
        newPassword: data.newPassword,
        confirmPassword: data.confirmPassword,
      };

      await dispatch(
        updateChangePassword({ passwordData, userId, token })
      ).unwrap();
      // dispatch(fetchStaffById(userId));

      changePasswordPopup.close();
    } catch (error) {
      console.error("Error:", error);
     
    } finally {
      setIsSending(false);
    }
  };

  return {
    currentStaff,
    handleToggleEnable,
    toggled,
    authData,
    handleChangePasswordPopup,
    handleChangePasswordCancel,
    changePasswordPopup,
    register,
    isSubmitting,
    errors,
    handleSubmit,
    toggleShowPassword,
    toggleShowNewPassword,
    showNewPassword,
    showConfirmPassword,
    toggleShowConfirmPassword,
    showPassword,
    isSending,
    handleChangePassword,
    dropdownRef
  };
};
