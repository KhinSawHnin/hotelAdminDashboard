import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { createGuest } from "../../stores/guestSlice";
import { useNavigate } from "react-router-dom";

export const useCreateGuest = (onSuccess) => {
  const dispatch = useDispatch();
  const navigate=useNavigate();

  const {
    register,
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
    reset,
  } = useForm();

  const handleNewGuest = async (data) => {
    try {
      const newGuestPayload = {
        ...data,
        birthDate: new Date(data.birthDate).toISOString().split("T")[0],
      };
      await dispatch(createGuest(newGuestPayload)).unwrap();
       navigate("/dashboard/guests");
      reset();
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Registration error:", error);
    }
  };
  return {
    register,
    handleNewGuest,
    isSubmitting,
    errors,
    handleSubmit,
    control,
    navigate
  };
};
