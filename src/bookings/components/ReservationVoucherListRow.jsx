import React from "react";
import { formatCreatedAt } from "../../utils/date";
import { Link } from "react-router-dom";
import { BiEdit, BiTrash } from "react-icons/bi";
import EditVoucherPopup from "./EditVoucherPopup";
import { MdPayments } from "react-icons/md";
import { useCheckoutRoomChange } from "../hooks/useCheckoutRoomChange";
import PaymentRefundPopup from "../../finance/components/PaymentRefundPopup";
import { TbListDetails } from "react-icons/tb";
import { HiOutlineCreditCard } from "react-icons/hi";
import { useReservationVoucherList } from "../hooks/useReservationVoucherList";
import PaymentCreateVoucher from "./PaymentCreateVoucher";
const ReservationVoucherListRow = ({
  voucher,
  activeStatus,
  authData,
  handleUpdateVoucherPopup,
  updateVoucherPopup,
  handleUpdateVoucher,
  handleUpdateVoucherCancel,
  currentReservation
 
  
}) => {
  const {
    paymentRefundPopup,
    handlePaymentRefundPopup,
    handlePaymentReundCancel,
  } = useCheckoutRoomChange();

    const {
      paymentPopup,
      handleCreatePayment,
      fields,
      append,
      remove,
      isSubmitting,
      errors,
      loadingPayment,
      handlePaymentPopup,
        handlePaymentCancel
     
    } = useReservationVoucherList(currentReservation);

  return (
    <tr className={`hover:bg-gray-100 h-[50px] text-black`}>
      {/* Checkbox column */}
      {/* <td className="p-4 text-start">
        {activeStatus === "Unpaid" && (
          <input
            type="checkbox"
            checked={selectedIds.includes(voucher.voucherNo)}
            onChange={() => handleCheckboxChange(voucher.voucherNo)}
          />
        )}
      </td> */}

      <td className="p-4">
        {activeStatus === "Unpaid" ? "" :  ""}
      </td>

      <td className="p-4">
        {activeStatus === "Unpaid" ? voucher.type || "" : voucher.incomeType}
        {/* //paid */}
      </td>

      <td className="p-4">
        {activeStatus === "Unpaid"
          ? formatCreatedAt(voucher.date)
          : voucher.paymentDate || ""}
      </td>

      {/* <td className="p-4 ">{ voucher.guestName}</td> */}
      <td className="p-4">
       {voucher.guestName}
        {/* //paid */}
      </td>

      <td className="p-4">
        {voucher.discount || 0} MMK
        {/* //paid */}
      </td>

      {/* <td className="p-4 ">
        {voucher.amountAndMethods?.map((amt, idx) => (
          <div key={idx}>{amt}</div>
        )) || ""}
      </td> */}
      <td className="p-4">
        {activeStatus === "Unpaid"
          ? `${voucher.paidPrice  || 0} MMK`
          : voucher.amountAndMethods?.map((amt, idx) => (
              <div key={idx}>{amt}</div>
            )) || <span>-</span>} 
           
      </td>

      <td className="p-4">
        {/* {activeStatus === "Unpaid"
          ? (voucher.leftPrice ?? 0)
          : (voucher.amountAndMethods?.reduce((sum, entry) => {
              const amount = parseFloat(entry.split(" ")[0]) || 0;
              return sum + amount;
            }, 0) ?? 0) + " MMK"} */}
            {activeStatus === "Unpaid" ? `${voucher?.leftPrice || 0} MMK` : ""}
            
      </td>

      <td className="p-4 flex gap-4">
        {authData?.response?.role !== "STAFF" && activeStatus === "Unpaid" && (
          <>
            <BiEdit
              onClick={() => handleUpdateVoucherPopup(voucher)}
              className="size-5 text-blue-600 hover:scale-110 transition-transform duration-150 cursor-pointer"
            />
            {updateVoucherPopup.isOpen && (
              <EditVoucherPopup
                handleUpdateVoucherCancel={handleUpdateVoucherCancel}
                handleUpdateVoucher={handleUpdateVoucher}
                voucher={updateVoucherPopup.popupData}
              />
            )}
             <HiOutlineCreditCard
              onClick={() => handlePaymentPopup(voucher)}
              className="size-5 text-red-600 hover:scale-110 transition-transform duration-150 cursor-pointer"
            />
            
               {paymentPopup.isOpen && (
          <PaymentCreateVoucher
            // selectedIds={selectedIds}
            // selectedVouchers={selectedVouchers}
            loadingPayment={loadingPayment}
            paymentPopup={paymentPopup}
            handleCreatePayment={handleCreatePayment}
            fields={fields}
            append={append}
            remove={remove}
            isSubmitting={isSubmitting}
            errors={errors}
            handlePaymentCancel={handlePaymentCancel}
            voucher={paymentPopup.popupData}
            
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
                payment={
                  voucher.amountAndMethods?.reduce((sum, entry) => {
                    const amount = parseFloat(entry.split(" ")[0]) || 0;
                    return sum + amount;
                  }, 0) ?? 0
                }
                onClose={handlePaymentReundCancel}
              />
            )}
          </>
        )}
      </td>

      {/* Always render Paid “Action” column, even if empty */}
      {activeStatus === "Paid" && (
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
