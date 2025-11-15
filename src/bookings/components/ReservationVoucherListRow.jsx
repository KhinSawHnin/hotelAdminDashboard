import React from 'react'
import { formatCreatedAt } from '../../utils/date';
import { Link } from 'react-router-dom';
import { TbListDetails } from 'react-icons/tb';
import { BiEdit, BiTrash } from 'react-icons/bi';

const ReservationVoucherListRow = ({voucher,idx,selectedIds,handleCheckboxChange,isDeleting,activeStatus}) => {
  return (
    <tr className={`hover:bg-gray-100 h-[50px] text-black`}>
          {/* Checkbox column */}
        <td className="p-4 text-start">
           {activeStatus === "Unpaid" && (
          <input
            type="checkbox"
             checked={selectedIds.includes(voucher.voucherNo)}
          onChange={() => handleCheckboxChange(voucher.voucherNo)}
          />
            )}
        </td>
         <td className="p-4 font-serif">{idx + 1}</td>
         
   
         <td className="p-4 font-serif">{voucher.voucherNo || "None"}</td>
       
         <td className="p-4 font-serif">
           {formatCreatedAt(voucher.date) || "None"}
         </td>
        <td className="p-4 font-serif">{voucher.guestName || "None"}</td>
         <td className="p-4 font-serif">{voucher.roomNo || "None"}</td>
         <td className="p-4 font-serif">{voucher.price || "None"}</td>
   
         <td className="p-4 font-serif flex gap-4">
           <Link
             to={`/dashboard/voucher_detail/${voucher.id}`}
             className="hover:scale-110 transition-transform duration-150"
           >
             <TbListDetails className="size-5 text-yellow-600" />
           </Link>
           <Link
             to={`/dashboard/voucher_edit/${voucher.id}`}
             className="hover:scale-110 transition-transform duration-150"
           >
             <BiEdit className="size-5 text-blue-600" />
           </Link>
           <button
            //  onClick={() => {
            //    handleDelete(voucher.id);
            //  }}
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

export default ReservationVoucherListRow