import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRooms } from "../../stores/roomSlice";

const useRoomList = () => {
  const dispatch = useDispatch();
  const roomData = useSelector((state) => state.room.roomData || {});
  const loading = useSelector((state) => state.room.loading);
  const status = {
    AVAILABLE: "Available",
    NORMAL_STAY: "Normal Stay",
    LONG_STAY: "Long Stay",
    IN_SERVICE: "In Service",
    STORE: "Store",
  };
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [roomStatus, setRoomStatus] = useState(null);
  const handleChange = (e) => {
    setSelectedRoom(e.target.value);
    const currentStatus = Object.entries(status).find(
      ([key, value]) => value === e.target.value
    );
    if (currentStatus !== undefined) {
      setRoomStatus(currentStatus[0]);
    } else {
      setRoomStatus(null);
    }
  };
  console.log("room status", roomStatus);
  useEffect(() => {
    if (roomStatus !== null) {
      dispatch(fetchRooms({ status: roomStatus }));
    } else {
      dispatch(fetchRooms({}));
    }
  }, [dispatch, roomStatus]);
  // console.log("rooms", roomData);
  return {
    roomData,
    loading,
    selectedRoom,
    handleChange,
    status,
    
  };
};

export default useRoomList;
