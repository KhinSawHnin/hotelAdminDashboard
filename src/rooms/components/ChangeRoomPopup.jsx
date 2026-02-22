import React from 'react'
import { changeRoomStatus } from '../../stores/roomSlice';
import { fetchDashboard } from '../../stores/dashboardSlice';
import { useDispatch } from 'react-redux';

import { fetchRoomById } from '../../stores/roomSlice';
import { useNavigate, useParams } from 'react-router-dom';
const ChangeRoomPopup = ({currentStatus,futureStatus,close}) => {
  const dispatch = useDispatch()
  const navigate=useNavigate()
  console.log("status check",futureStatus)
  const {id}=useParams()
  const ChangeStatus = async (status) => {
    await dispatch(changeRoomStatus({ id, status })).unwrap();
    await dispatch(fetchRoomById({ id })).unwrap();
    navigate(0)
  };
  return (
     <div className="fixed inset-0 bg-black/80 z-[1000] opacity-100  grid place-items-center p-4">
          <div className="bg-white  rounded-xl shadow-2xl text-lg max-w-md w-full p-5 animate-scaleIn">
            <div className="flex flex-col items-start ">
            
            <p className="mb-5 text-gray-600 ">
            Are You Sure You Want To Change { futureStatus === "STAYING_IN_SERVICE" ? "Make Up" : futureStatus}?
            </p>
          </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={()=>ChangeStatus(futureStatus)}
                className="px-4 py-2 inline-flex items-center border text-white bg-[var(--color-regal-pink)] focus:ring-red-700 focus:border-red-500 rounded-lg hover:bg-red-700"
              >
                Yes 
                
              </button>
              <button
              type="button"
              onClick={close}
                className="px-4 py-2 border text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] cursor-pointer rounded-lg hover:bg-[#C39596] hover:text-white"
                autoFocus
              >
               No
              </button>
            </div>
          </div>
        </div>
  )
}

export default ChangeRoomPopup