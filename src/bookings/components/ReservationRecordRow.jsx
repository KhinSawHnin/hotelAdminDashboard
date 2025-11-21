import React from 'react'
import { formatCreatedAt } from '../../utils/date'
import { Link } from 'react-router-dom'
import { TbListDetails } from 'react-icons/tb'
import { BiEdit, BiTrash } from 'react-icons/bi'

const ReservationRecordRow = ({reservationRecord,no, handleDelete,isDeleting,}) => {
  return (
     <tr className={`hover:bg-gray-100 h-[50px] text-black`}>
      <td className="p-4 font-serif">{no}</td>

      <td className="p-4 font-serif">{reservationRecord.guestName || "None"}</td>
      {/* <td className="p-4 font-serif">{reservationRecord.email || "None"}</td> */}
      <td className="p-4 font-serif">
        {formatCreatedAt(reservationRecord.checkInTime) || "None"}
      </td>
      <td className="p-4 font-serif">
        {reservationRecord.checkOutTime
          ? formatCreatedAt(reservationRecord.checkOutTime)
          : "None"}
      </td>
      <td className="p-4 font-serif">{reservationRecord.roomNo || "None"}</td>
      <td className="p-4 font-serif">{reservationRecord.daysOfStay || "None"}</td>

    </tr>
  )
}

export default ReservationRecordRow