import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchReservationById, updateLongStayPrice } from "../../stores/reservationSlice";
// import { fetchRoomName } from "../../stores/roomSlice";
import { useForm } from "react-hook-form";
import { usePopup } from "../../common/hooks/usePopup";
import toast from "react-hot-toast";


export const useReservationDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [showSelect, setShowSelect] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const updateLongStayPopup = usePopup();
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

  const handleLongStayPrice=async( reservationId,price)=>{
    try{
      const response =await dispatch(updateLongStayPrice({ reservationId, price })).unwrap();
       toast.success(response.message);
      updateLongStayPopup.close();
   
   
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
    updateLongStayPopup
    
  };
};
