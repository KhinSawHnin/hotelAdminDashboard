import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchStaff,
  fetchStaffById,
  updateStaff,
} from "../../stores/staffSlice";

export const useEditStaff = () => {
  const dispatch = useDispatch();
  const { id } = useParams();

  const navigate=useNavigate();

  const [isSending, setIsSending] = useState(false);

  const currentStaff = useSelector((state) => state.staff.currentStaff);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { isSubmitting, errors },
  } = useForm({ defaultValues: { birthDate: null, joinDate: null } });

  useEffect(() => {
    if (currentStaff) {
      setValue(
        "birthDate",
        currentStaff.birthDate ? new Date(currentStaff.birthDate) : null
      );
      setValue(
        "joinDate",
        currentStaff.joinDate ? new Date(currentStaff.joinDate) : null
      );
    }
  }, [currentStaff, setValue]);

  // Fetch staff by ID on mount
  useEffect(() => {
    if (id) {
      dispatch(fetchStaffById(id));
    }
  }, [id, dispatch]);

  const handleUpdateStaff = async (data) => {
    try {
      setIsSending(true);
      const staffPayload = {
       ...data,
        birthDate: new Date(data.birthDate).toISOString().split("T")[0],
        joinDate: new Date(data.joinDate).toISOString().split("T")[0],
      };
      await dispatch(updateStaff({ id, staffData: staffPayload })).unwrap();
      await dispatch(fetchStaff({ page: 0, size: 10 })).unwrap();
      navigate("/dashboard/staff")
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsSending(false);
    }
  };

  return {
    register,
    handleSubmit,
    isSubmitting,
    handleUpdateStaff,
    errors,
    setValue,
    currentStaff,
    isSending,
    control,
    navigate
  };
};
