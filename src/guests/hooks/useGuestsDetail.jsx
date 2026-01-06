import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchChangeStatusGuest,
  fetchGuest,
  fetchGuestById,
} from "../../stores/guestSlice";
import toast from "react-hot-toast";

export const useGuestDetail = () => {
  const { id } = useParams();


  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {currentGuest} = useSelector((state) => state.guest);
  const [isSending, setIsSending] = useState(false);


   useEffect(() => {
    if (id) {
       dispatch(fetchGuestById(id));
    }
  }, [id, dispatch]);

  //for status change
  const handleStatusChange = async (id, status) => {
    if (!id) return;
    try {
      setIsSending(true);

      const updatedStatus = await dispatch(
        fetchChangeStatusGuest({ id, status })
      ).unwrap();

      await dispatch(fetchGuest({ page: 0, size: 10 })).unwrap();
      toast.success(updatedStatus.message);
      navigate("/dashboard/guests");
    } catch (error) {
      console.error("Status change error:", error);
    } finally {
      setIsSending(false);
    }
  };

  return {
    currentGuest,
    handleStatusChange,
    isSending,
  };
};
