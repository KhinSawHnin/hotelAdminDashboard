import React from 'react'
import { formatMyanmarDateTime } from "../../utils/date";

const CustomerRecordRow = ({currentGuest,no}) => {
  return (
    <tr className={`hover:bg-gray-100 h-[50px] text-black`}>
         <td className="p-4 ">{no}</td>
   
         <td className="p-4 ">{currentGuest.guestName || "None"}</td>
         {/* <td className="p-4 ">{currentGuest.email || "None"}</td> */}
         <td className="p-4 ">
           {formatMyanmarDateTime(currentGuest.checkInTime) || "None"}
         </td>
         <td className="p-4 ">
           {currentGuest.checkOutTime
             ? formatMyanmarDateTime(currentGuest.checkOutTime)
             : "None"}
         </td>
         <td className="p-4 ">{currentGuest.roomNo || "None"}</td>
         <td className="p-4 ">{currentGuest.daysOfStay || 0}</td>
   
         
       </tr>
  )
}

export default CustomerRecordRow