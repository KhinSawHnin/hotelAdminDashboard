import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchReservationById,
  updateLongStayPrice,
} from "../../stores/reservationSlice";
// import { fetchRoomName } from "../../stores/roomSlice";
import { useForm } from "react-hook-form";
import { usePopup } from "../../common/hooks/usePopup";
import toast from "react-hot-toast";
import { updateNoGuest } from "../../stores/guestSlice";

export const useReservationDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
    const navigate = useNavigate();
  const [showSelect, setShowSelect] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
   const [loading, setLoading] = useState(false);
  const updateLongStayPopup = usePopup();
  const updateNoGuestPopup = usePopup();
  const currentReservation = useSelector(
    (state) => state.reservation?.currentReservation
  );

  const { setValue } = useForm();

  //  const selectedRoom = watch("roomId");

  useEffect(() => {
    dispatch(fetchReservationById(id));
  }, [dispatch, id]);

  const handleLongStayPopup = () => {
    updateLongStayPopup.open();
  };
  const handleLongStayCancel = () => {
    updateLongStayPopup.close();
  };

   const handleNoGuestPopup = () => {
    updateNoGuestPopup.open();
  };
  const handleNoGuestCancel = () => {
    updateNoGuestPopup.close();
  };
  //change price pr night
  const handleLongStayPrice = async (data) => {
    const { reservationId, price } = data;
    // console.log("data",data)
    try {
        setLoading(true);
       await dispatch(
        updateLongStayPrice({id: currentReservation.id, newReservationId: reservationId, price })).unwrap();
   
      navigate("/dashboard/reservation");
      updateLongStayPopup.close();
    } catch (error) {
      toast.error(error.message);
    }
  };


   //change no guest
  const handleNoGuestChange = async (data) => {
    const { guestId, guests } = data;
    console.log("data",data)
    try {
        setLoading(true);
      const response= await dispatch(
        updateNoGuest({id: currentReservation.id, newGuestId: guestId, guests })).unwrap();
   
      navigate("/dashboard/reservation");
      updateNoGuestPopup.close();
      console.log("resp=onse is",response.data)
    } catch (error) {
      toast.error(error.message);
    }
  };
  const cancelButton = currentReservation?.status === "BOOKING";

  const hideActionButtons =
    currentReservation?.status === "FINISHED" ||
    currentReservation?.status === "CANCELED";

  useEffect(() => {
    if (currentReservation?.roomDetails?.no) {
      setValue("roomId", Number(currentReservation.roomDetails.no));
    }
  }, [currentReservation]);

  return {
    currentReservation,
    showSelect,
    selectedRoom,
    setSelectedRoom,
    cancelButton,
    hideActionButtons,
    handleLongStayPrice,
    handleLongStayPopup,
    handleLongStayCancel,
    updateLongStayPopup,
    loading,
    handleNoGuestPopup,
    handleNoGuestCancel,
    updateNoGuestPopup,
    handleNoGuestChange
  };
};
