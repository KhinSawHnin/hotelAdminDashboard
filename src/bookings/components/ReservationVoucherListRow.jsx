import React from "react";
import { formatCreatedAt } from "../../utils/date";
import { Link } from "react-router-dom";
import { BiEdit, BiTrash } from "react-icons/bi";
import EditVoucherPopup from "./EditVoucherPopup";
import { MdPayments } from "react-icons/md";
import { useCheckoutRoomChange } from "../hooks/useCheckoutRoomChange";
import PaymentRefundPopup from "../../finance/components/PaymentRefundPopup";
import { TbListDetails } from "react-icons/tb";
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
  const {
    paymentRefundPopup,
    handlePaymentRefundPopup,
    handlePaymentReundCancel,
  } = useCheckoutRoomChange();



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
      
       <td className="p-4">
        {activeStatus === "Unpaid"
          ? ""
          : voucher.incomeType || "None"}
      </td>
    
        <td className="p-4">
        {activeStatus === "Unpaid"
          ? voucher.type || "None"
          : "None"}
      </td>

      <td className="p-4">
        {" "}
        {formatCreatedAt(
          activeStatus === "Unpaid" ? voucher.date : voucher.paymentDate
        ) || "None"}{" "}
      </td>
      <td className="p-4 ">{voucher.guestName || "None"}</td>
      <td className="p-4 ">{voucher.roomNo || "None"}</td>
      <td className="p-4">
        {activeStatus === "Unpaid" ? voucher.price ?? 0 : voucher?.paymentAmountMap?.map((item)=>item).join(",") ?? 0} MMK
      </td>

      <td className="p-4 flex gap-4">
  {authData?.response?.role !== "STAFF" && activeStatus === "Unpaid" && (
    <>
      <BiEdit
        onClick={() => handleUpdateVoucherPopup(voucher)}
        className="size-5 text-blue-600"
      />
      {updateVoucherPopup.isOpen && (
        <EditVoucherPopup
          handleUpdateVoucherCancel={handleUpdateVoucherCancel}
          handleUpdateVoucher={handleUpdateVoucher}
          voucher={updateVoucherPopup.popupData}
        />
      )}
    </>
  )}

  {authData?.response?.role !== "STAFF" && activeStatus === "Paid" && (
    <>
      <button
        onClick={handlePaymentRefundPopup}
        className="group flex items-center gap-2 px-3 py-1.5 cursor-pointer
                   text-sm font-bold text-orange-600 rounded-lg transition-all duration-200 ease-in-out hover:text-regal-pink"
      >
        <MdPayments className="w-5 h-5 transition-transform duration-200 group-hover:-rotate-12" />
      </button>
      {paymentRefundPopup.isOpen && (
        <PaymentRefundPopup
          id={voucher?.id}
          payment={voucher?.amount}
          onClose={handlePaymentReundCancel}
        />
      )}
    </>
  )}
</td>

{/* Always render Paid “Action” column, even if empty */}
{ activeStatus === "Paid" && (
  <td className="p-4 ">
    <Link
      to={`/dashboard/balance_refundDetail/${voucher.id}`}
      className="hover:scale-110 transition-transform duration-150"
    >
      <TbListDetails className="size-5 text-yellow-600" />
    </Link>
  </td>
)}

     
    </tr>
  );
};

export default ReservationVoucherListRow;
