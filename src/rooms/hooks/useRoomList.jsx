import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRooms } from "../../stores/roomSlice";

const useRoomList = () => {
  const dispatch = useDispatch();
  const roomData = useSelector((state) => state.room.roomData || {});
  const totalItems=useSelector((state)=>state.room.totalItems);
  const totalPages=useSelector((state)=>state.room.totalPages);
  const loading = useSelector((state) => state.room.loading);
  const status = {
    AVAILABLE: "Available",
    NORMAL_STAY: "Normal Stay",
    LONG_STAY: "Long Stay",
    IN_SERVICE: "In Service",
    STORE: "Store",
  };
 

   const [size, setSize] = useState(10); 
   const [page, setPage] = useState(0);


  useEffect(() => {
    
      dispatch(fetchRooms({ page:page, size:10 }));
    
  }, [dispatch, page,size]);
  console.log("rooms", roomData);
  return {
    roomData,
    loading,
    totalItems,
    totalPages,
    size,
    page,
    setPage,
    status,
    
  };
};

export default useRoomList;
