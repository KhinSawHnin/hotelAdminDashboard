import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchStaffById, toggleStaffEnabled } from "../../stores/staffSlice";
import toast from "react-hot-toast";
import { usePopup } from "../../common/hooks/usePopup";
import { useForm } from "react-hook-form";

export const useStaffDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();


   const changePasswordPopup = usePopup();
   
  

  const currentStaff = useSelector((state) => state.staff?.currentStaff);
const authData = JSON.parse(localStorage.getItem("authData") || "{}");

const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
    reset,
  } = useForm();


  useEffect(() => {
    dispatch(fetchStaffById(id));
  }, [dispatch, id]);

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
      await dispatch(fetchStaffById(id));
      //  console.log("updatedStaffEnable",updatedStaffEnable)
      toast.success(updatedStaffEnable.message);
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
  

  return {
    currentStaff,
    handleToggleEnable,
    toggled,
    authData,
    handleChangePasswordPopup,
    handleChangePasswordCancel,
    changePasswordPopup,
     register,
    handleSubmit,
  };
};
