import { useDispatch, useSelector } from "react-redux";
import {
  changeRoom,
  checkoutReservation,
  extendDaysReservation,
  extendHoursReservation,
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
  const checkoutPopup = usePopup();
  const extendHourPopup = usePopup();
  const extendDayPopup = usePopup();
  const checkoutData = useSelector((state) => state.reservation.checkoutData);
  const changeRoomData = useSelector(
    (state) => state.reservation.changeRoomData
  );
  const [loading, setLoading] = useState(false);



  const handleCheckoutPopup = () => {
    checkoutPopup.open();
  };
  const handleCheckoutCancel = () => {
    checkoutPopup.close();
  };

  const handleExtendHourPopup = () => {
    extendHourPopup.open();
  };
  const handleExtendHourCancel = () => {
    extendHourPopup.close();
  };

    const handleExtendDatePopup = () => {
    extendDayPopup.open();
  };
  const handleExtendDateCancel = () => {
    extendDayPopup.close();
  };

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

  const handleChangeRoom = async (id, newRoomId) => {
    try {
      setLoading(true);
      console.log("Changing room for reservation:", id, "to room:", newRoomId);
      const response = await dispatch(changeRoom({ id, newRoomId })).unwrap();
      toast.success(response.message);
      await dispatch(fetchReservationById(id));
      navigate("/dashboard/reservation");
    } catch (error) {
      toast.error(error);
    } finally {
      setLoading(false);
    }
  };

  //extend hours  create


  const handleExtendHours = async (data) => {
   
    try {
      const extendHourPayload={
        id: id,
        hour:parseInt(data.hour),
        price: parseInt(data.price),
      }
      const response=await dispatch(extendHoursReservation(extendHourPayload)).unwrap();
         
      toast.success(response.message);
      extendHourPopup.close();
    } catch (error) {
      toast.error(error.message);
    }
  };

//extend days create
const handleExtendDays = async (data) => {
  console.log("User selected days:", data.days); 

  try {
    const response = await dispatch(
      extendDaysReservation({
        id,
        days: data.days, 
      })
    ).unwrap();

    toast.success(response.message);
    extendDayPopup.close();
  } catch (error) {
    toast.error(error.message);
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
    handleCheckoutCancel,
    handleExtendHours,
    extendHourPopup,
    handleExtendHourPopup,
    handleExtendHourCancel,
    handleExtendDays,
    extendDayPopup,
    handleExtendDatePopup,
    handleExtendDateCancel


  };
};
