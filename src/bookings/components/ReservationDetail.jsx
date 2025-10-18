import React from 'react'
import { useReservationDetail } from '../hooks/useReservationDetail'

const ReservationDetail = () => {
    const {currentReservation}=useReservationDetail();

    console.log("currentReservation",currentReservation)
  return (
    <div>ReservationDetail</div>
  )
}

export default ReservationDetail