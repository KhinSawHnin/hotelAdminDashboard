import React from "react";
import { formatCreatedAt } from "../../utils/date";
import { Link } from "react-router-dom";
import { BiEdit, BiTrash } from "react-icons/bi";
import EditVoucherPopup from "./EditVoucherPopup";

const ReservationVoucherListRow = ({
  voucher,
  selectedIds,
  handleCheckboxChange,
  activeStatus,
  no,
  authData,
  handleUpdateVoucherPopup,
  updateVoucherPopup,
  handleUpdateVoucher,
  handleUpdateVoucherCancel,
  
}) => {

  // console.log("voucher",voucher)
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
      <td className="p-4 ">{no}</td>

      <td className="p-4 ">{voucher.voucherNo || "None"}</td>

      <td className="p-4 ">{formatCreatedAt(voucher.date) || "None"}</td>
      <td className="p-4 ">{voucher.guestName || "None"}</td>
      <td className="p-4 ">{voucher.roomNo || "None"}</td>
      <td className="p-4 ">{voucher.price || "None"}</td>

      <td className="p-4  flex gap-4">
        {authData?.response?.role !== "STAFF" && activeStatus === "Unpaid" && (
          <>
            
              <BiEdit onClick={() => handleUpdateVoucherPopup(voucher)} className="size-5 text-blue-600"  />
              

            {updateVoucherPopup.isOpen && (
              <EditVoucherPopup
                handleUpdateVoucherCancel={handleUpdateVoucherCancel}
                handleUpdateVoucher={handleUpdateVoucher}
               
               
              />
            )}
          </>
        )}
      </td>
    </tr>
  );
};

export default ReservationVoucherListRow;
