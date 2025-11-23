import { useEffect, useState} from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchReservationById } from "../../stores/reservationSlice";
import { fetchRoomName } from "../../stores/roomSlice";
import { useForm } from "react-hook-form";


export const useReservationDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
const [showSelect, setShowSelect] = useState(false);
  const currentReservation = useSelector((state) => state.reservation?.currentReservation);
 
   const {
     watch,
      setValue,
    } = useForm();

       const selectedRoom = watch("roomId");

  useEffect(() => {
    dispatch(fetchReservationById(id));
  }, [dispatch, id]);

  const handleChangeRoomClick = () => {
  setShowSelect(true);
  dispatch(fetchRoomName(currentReservation?.stayType)); // fetch every open
};

const closeChangeRoom = () => {
  setShowSelect(false);
  setValue("roomId", currentReservation?.roomDetails?.no ?? null);
};

useEffect(() => {
  if (currentReservation?.roomDetails?.no) {
    setValue("roomId", Number(currentReservation.roomDetails.no));
  }
}, [currentReservation]);

 
  return {
    currentReservation,
    showSelect,
    closeChangeRoom,
    handleChangeRoomClick,
    selectedRoom
   
 
  };
};
