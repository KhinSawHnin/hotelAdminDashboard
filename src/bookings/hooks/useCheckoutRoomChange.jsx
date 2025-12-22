import { useDispatch, useSelector } from "react-redux";
import {
  changeRoom,
  checkoutReservation,
  fetchReservationById,
} from "../../stores/reservationSlice";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useState } from "react";
import { usePopup } from "../../common/hooks/usePopup";


export const useCheckoutRoomChange = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const checkoutPopup=usePopup();
  const checkoutData = useSelector((state) => state.reservation.checkoutData);
  const changeRoomData = useSelector((state) => state.reservation.changeRoomData);
  const [loading, setLoading] = useState(false);

      const handleCheckoutPopup=()=>{
   checkoutPopup.open();
  }
  const handleCheckoutCancel=()=>{
   checkoutPopup.close();
  }

  //checkout
  const handleCheckout = async (checkoutTime) => {
    try {
      const response = await dispatch(
        checkoutReservation({ id, checkout: checkoutTime })
      ).unwrap();
      toast.success(response.message);
      navigate("/dashboard/reservation");
      checkoutPopup.close();
    } catch (error) {
      toast.error(error.message);
    }
  };
  //check out
  const onCheckout = () => {
    const checkoutTime = new Date().toISOString();
    handleCheckout(checkoutTime);
  };

  //change room

  const handleChangeRoom = async (id,newRoomId) => {
    try {
      setLoading(true);
       console.log("Changing room for reservation:", id, "to room:", newRoomId);
      const response = await dispatch(changeRoom({ id, newRoomId })).unwrap();
      toast.success(response.response);
      await dispatch(fetchReservationById(id));
      navigate("/dashboard/reservation");
    } catch (error) {
      toast.error(error);
    } finally {
      setLoading(false);
    }
  };

  return {
    onCheckout,
    checkoutData,
    handleChangeRoom,
    changeRoomData,
    loading,
    checkoutPopup,
    handleCheckoutPopup,
    handleCheckoutCancel

  };
};
