import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchReservationById } from "../../stores/reservationSlice";
// import { fetchRoomName } from "../../stores/roomSlice";
import { useForm } from "react-hook-form";


export const useReservationDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [showSelect, setShowSelect] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const currentReservation = useSelector(
    (state) => state.reservation?.currentReservation
  );
 

  const { setValue } = useForm();

  //  const selectedRoom = watch("roomId");

  useEffect(() => {
    dispatch(fetchReservationById(id));
  }, [dispatch, id]);


    


  // const handleChangeRoomClick = async () => {
  //   const currentRoom = currentReservation?.roomDetails?.no;
  //   setShowSelect(true);
  //   setSelectedRoom(currentRoom);
  //   setValue("roomId", currentRoom);
  //   // await dispatch(fetchRoomName(currentReservation?.stayType)).unwrap(); // fetch every open
  // };

  // const closeChangeRoom = () => {
  //   const originalRoom = currentReservation?.roomDetails?.no ?? null;
  //   setShowSelect(false);
  //   setSelectedRoom(originalRoom);
  //   setValue("roomId", originalRoom);
  // };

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
  };
};
