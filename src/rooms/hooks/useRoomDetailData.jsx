import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchRoomById } from '../../stores/roomSlice';
import { useParams } from 'react-router-dom';
import { usePopup } from '../../common/hooks/usePopup';

const useRoomDetailData = () => {
    const {id}=useParams();
    const dispatch=useDispatch();
    const roomData=useSelector((state)=>state.room.roomDetail)
    const loading=useSelector((state)=>state.room.loading)
    useEffect(()=>{
        dispatch(fetchRoomById({id}))
    },[dispatch,id])
  const changePopup = usePopup();
  const handleRoomChangePopup = () => {
    changePopup.open()
  }
  const handleStatusCancel = () => {
     changePopup.close()
   }
 
  return {
    roomData,
    loading,
    dispatch,
    id,
    changePopup,
    handleRoomChangePopup,
    handleStatusCancel
  }
}

export default useRoomDetailData