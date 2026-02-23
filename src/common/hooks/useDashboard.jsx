import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect ,useState} from 'react';
import { fetchDashboard } from '../../stores/dashboardSlice';
import { changeRoomStatus } from '../../stores/roomSlice';
import {usePopup} from "./usePopup";
const useDashboard = () => {
   const roomPopup=usePopup();
 
    const dispatch=useDispatch();
    const dashboardList =useSelector((state)=>state.dashboard.dashboardList);
    const loading=useSelector((state)=>state.dashboard.loading);
useEffect(()=>{
    dispatch(fetchDashboard({}))
}, [dispatch])
  const stayingData =dashboardList?.rooms?.longStayRooms + dashboardList?.rooms?.normalStayRooms + dashboardList?.rooms?.sectionRooms
   const data = {
    labels: ["Available","Booking", "Staying","In Service"],
    datasets: [
      {
        label: "Rooms",
        data: [dashboardList?.rooms?.availableRooms,
          dashboardList?.rooms?.bookingRooms,
           stayingData, 
          dashboardList?.rooms?.serviceRooms],
        backgroundColor: [
          "#00b300",
          "#66ccff",
          "#ff6699",
          "#ffb31a",
        ],
        borderColor: [
          "#00b300",
          "#66ccff",
          "#ff6699",
          "#ffb31a",
        ],
        borderWidth: 1,
      },
    ],
  };
  const [selectedRoom, setSelectedRoom] = useState(null);
  const options = {
    cutout: "50%", // This makes it a donut instead of a pie
    radius: 100,
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: {
      callbacks: {
        label: function (context) {
          const label = context.label;
          const total = context.raw;

          // Only customize tooltip for "Staying"
          if (label === "Staying") {
            const longStay = dashboardList?.rooms?.longStayRooms || 0;
            const normalStay = dashboardList?.rooms?.normalStayRooms || 0;
            const sectionStay = dashboardList?.rooms?.sectionRooms || 0;

            return [
              `Staying: ${total}`,
              `  • Long Stay: ${longStay}`,
              `  • Normal Stay: ${normalStay}`,
              `  • Section: ${sectionStay}`
            ];
          }

         
          return `${label}: ${total}`;
        }
      }
    },
      legend: {
        position: "right",
      },
    },
  };
const changeRoomPopup=async(r)=>{
  setSelectedRoom({
    id:r.no,
    status:"AVAILABLE"
  })
 roomPopup.open()
}
const changeRoomCancel=async()=>{
  roomPopup.close()
}
 
  return{
    dashboardList,
    loading,
    data, options,
  selectedRoom,
    open,
    changeRoomPopup,
    roomPopup,
    changeRoomCancel
  }
}

export default useDashboard