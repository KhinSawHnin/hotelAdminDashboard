import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchRooms } from '../../stores/roomSlice';

const useRoomList = () => {
    const dispatch =useDispatch();
    const roomData=useSelector((state)=>state.room.roomData || {});
    const loading=useSelector((state)=>state.room.loading)
    useEffect(()=>{
        dispatch(fetchRooms({}))
    },[dispatch]);
    console.log("rooms",roomData)
  return {
    roomData,
   loading,
   
  }
}

export default useRoomList