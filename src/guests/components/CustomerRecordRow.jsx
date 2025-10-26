import React from 'react'
import { formatCreatedAt } from '../../utils/date'

const CustomerRecordRow = ({currentGuest, idx}) => {
  return (
    <tr className={`hover:bg-gray-100 h-[50px] text-black`}>
         <td className="p-4 font-serif">{idx + 1}</td>
   
         <td className="p-4 font-serif">{currentGuest.guestName || "None"}</td>
         {/* <td className="p-4 font-serif">{currentGuest.email || "None"}</td> */}
         <td className="p-4 font-serif">
           {formatCreatedAt(currentGuest.checkInTime) || "None"}
         </td>
         <td className="p-4 font-serif">
           {currentGuest.checkOutTime
             ? formatCreatedAt(currentGuest.checkOutTime)
             : "None"}
         </td>
         <td className="p-4 font-serif">{currentGuest.roomNo || "None"}</td>
         <td className="p-4 font-serif">{currentGuest.daysOfStay || "None"}</td>
   
         
       </tr>
  )
}

export default CustomerRecordRow