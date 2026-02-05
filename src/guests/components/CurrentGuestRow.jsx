import React from 'react'
import { formatMyanmarDateTime } from '../../utils/date';

const CurrentGuestRow = ({recordGuest,no}) => {

  return (
   <>
    <tr className={`hover:bg-gray-100 h-[50px] text-black`}>
      <td className="p-4 ">{no || 0}</td>

      <td className="p-4 ">{recordGuest.guestName || "None"}</td>
      {/* <td className="p-4 ">{recordGuest.email || "None"}</td> */}
      <td className="p-4 ">
        {formatMyanmarDateTime(recordGuest.checkInTime) || "None"}
      </td>
    
      <td className="p-4">
              {recordGuest.checkOutTime ? (
                formatMyanmarDateTime(recordGuest.checkOutTime)
              ) : (
                <span className="px-2 py-1 rounded bg-yellow-100 text-regal-pink font-medium">
                  Not checked out yet
                </span>
              )}
            </td>
      <td className="p-4 ">{recordGuest.roomNo || "None"}</td>
      <td className="p-4 ">{recordGuest.daysOfStay || 0}</td>

      
    </tr>
   </>
  )
}

export default CurrentGuestRow