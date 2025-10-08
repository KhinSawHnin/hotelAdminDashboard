import { useDispatch } from "react-redux";
import { createStaff } from "../../stores/staffSlice";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const useCreateStaff = () => {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
    reset,
  } = useForm();

  const handleNewStaff = async (data) => {
    try {
      const newStaffPayload = {
        ...data,
        birthDate: new Date(data.birthDate).toISOString().split("T")[0],
        joinDate: new Date(data.joinDate).toISOString().split("T")[0],
      };
      await dispatch(createStaff(newStaffPayload)).unwrap();
      reset();
    } catch (error) {
      console.error("Registration error:", error);
    }
  };
  return {
    register,
    handleNewStaff,
    isSubmitting,
    errors,
    handleSubmit,
    control,
  };
};
