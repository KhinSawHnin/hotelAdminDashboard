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

      <td className="p-4 font-serif flex gap-4">
        <Link
          to={`/dashboard/reservationRecord_detail/${reservationRecord.id}`}
          className="hover:scale-110 transition-transform duration-150"
        >
          <TbListDetails className="size-5 text-yellow-600" />
        </Link>
        <Link
          to={`/dashboard/reservationRecord_edit/${reservationRecord.id}`}
          className="hover:scale-110 transition-transform duration-150"
        >
          <BiEdit className="size-5 text-blue-600" />
        </Link>
        <button
        //   onClick={() => {
        //     handleDelete(reservationRecord.id);
        //   }}
          className="hover:scale-110 transition-transform duration-150"
        >
          {/* <BiTrash className="size-6 text-red-600" /> */}
          <div className="flex items-center gap-3">
            {isDeleting ? (
              <l-bouncy size="20" speed="1.75" color="red"></l-bouncy>
            ) : (
              <>
                <BiTrash className="size-5 text-red-600" />
              </>
            )}
          </div>
        </button>
      </td>
    </tr>
  )
}

export default ReservationRecordRow