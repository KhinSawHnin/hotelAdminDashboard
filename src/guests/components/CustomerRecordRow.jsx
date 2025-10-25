import React from 'react'
import { formatCreatedAt } from '../../utils/date'

const CustomerRecordRow = ({recordGuest, idx}) => {
  return (
    <tr className={`hover:bg-gray-100 h-[50px] text-black`}>
         <td className="p-4 font-serif">{idx + 1}</td>
   
         <td className="p-4 font-serif">{recordGuest.guestName || "None"}</td>
         {/* <td className="p-4 font-serif">{recordGuest.email || "None"}</td> */}
         <td className="p-4 font-serif">
           {formatCreatedAt(recordGuest.checkInTime) || "None"}
         </td>
         <td className="p-4 font-serif">
           {recordGuest.checkOutTime
             ? formatCreatedAt(recordGuest.checkOutTime)
             : "None"}
         </td>
         <td className="p-4 font-serif">{recordGuest.roomNo || "None"}</td>
         <td className="p-4 font-serif">{recordGuest.daysOfStay || "None"}</td>
   
         
       </tr>
  )
}

export default CustomerRecordRow