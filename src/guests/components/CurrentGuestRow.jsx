import React from 'react'
import { formatCreatedAt } from '../../utils/date';

const CurrentGuestRow = ({recordGuest,no}) => {

  return (
   <>
    <tr className={`hover:bg-gray-100 h-[50px] text-black`}>
      <td className="p-4 ">{no || 0}</td>

      <td className="p-4 ">{recordGuest.guestName || "None"}</td>
      {/* <td className="p-4 ">{recordGuest.email || "None"}</td> */}
      <td className="p-4 ">
        {formatCreatedAt(recordGuest.checkInTime) || "None"}
      </td>
      <td className="p-4 ">
        {recordGuest.checkOutTime
          ? formatCreatedAt(recordGuest.checkOutTime)
          : "None"}
      </td>
      <td className="p-4 ">{recordGuest.roomNo || "None"}</td>
      <td className="p-4 ">{recordGuest.daysOfStay || "None"}</td>

      
    </tr>
   </>
  )
}

export default CurrentGuestRow