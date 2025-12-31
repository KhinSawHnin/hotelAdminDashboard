import React from "react";
import { useReservationVoucherList } from "../hooks/useReservationVoucherList";

const PaymentCreateVoucher = ({
  selectedIds,
  selectedVouchers,
  loadingPayment,
  setShowPaymentModal,
}) => {
  const { register, handleSubmit, handleCreatePayment } =
    useReservationVoucherList();
  // console.log("selectedVouchers, is",selectedVouchers)
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center   bg-black/50 backdrop-blur-sm ">
      <div className="bg-white rounded-lg  p-6 ">
        <h2 className="text-xl font-semibold mb-4">Pay for daily vouchers</h2>

        {loadingPayment ? (
          <div className="flex justify-center items-center py-10">
            <ImSpinner3 className="animate-spin text-[#C51114BD] size-12" />
          </div>
        ) : (
          <div className="max-h-100 overflow-y-auto">
            <table className="w-full text-sm border-collapse bg-white shadow-md rounded-lg ">
              <thead className="bg-[#C51114BD] text-white text-left sticky top-0 z-20">
                <tr>
                  <th className="p-3 ">Voucher No</th>
                  <th className="p-3 ">Date</th>
                  <th className="p-3 ">ReservationId</th>
                  <th className="p-3 ">Guest Name</th>
                  <th className="p-3 ">Room No.</th>
                  <th className="p-3 ">Price (MMK)</th>
                </tr>
              </thead>
              <tbody>
                {selectedVouchers
                  .filter((v) => selectedIds.includes(v.voucherNo))
                  .map((voucher) => (
                    <tr
                      key={voucher.voucherNo}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="p-3 ">{voucher.voucherNo}</td>
                      <td className="p-3 ">{voucher.date}</td>
                      <td className="p-3 ">{voucher.reservationId}</td>
                      <td className="p-3 ">{voucher.guestName}</td>
                      <td className="p-3  text-center">{voucher.roomNo}</td>
                      <td className="p-3  text-right">
                        {voucher.price.toLocaleString()}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
            {/* Total Price above buttons */}
            <div className="flex justify-end items-center font-semibold text-gray-900 text-lg sticky bottom-0 z-20 bg-white shadow-lg py-4 ">
              <span className="flex items-center gap-2 bg-white text-gray-900 px-4 py-2 rounded-lg shadow-md border border-yellow-500">
                <span className="text-sm font-medium">Total:</span>
                <span className="text-xl font-bold">
                  {selectedVouchers
                    .filter((v) => selectedIds.includes(v.voucherNo))
                    .reduce((sum, v) => sum + v.price, 0)
                    .toLocaleString()}
                  MMK
                </span>
              </span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit(handleCreatePayment)}>
          <div className="flex items-center  gap-4 mt-4">
            <div className="flex  gap-2">
              <label>Payment Method</label>
              <select
                {...register("paymentMethod", { required: true })}
                className="w-[200px] h-11 rounded-lg p-2 border shadow-md"
              >
                <option value="">Select Pay Method</option>
                <option value="CASH">Cash</option>
                <option value="KPAY">KPay</option>
                 <option value="DEPOSIT">Deposit</option>
                <option value="EXPEDIA">Expedia</option>
              </select>
            </div>

            <div className="flex  gap-2">
              <label>Note</label>
              <textarea
                {...register("note")}
                className="w-[200px] min-h-[60px] p-2 rounded-lg border shadow-md"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={() => setShowPaymentModal(false)}
            className="px-4 py-2 border text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] cursor-pointer rounded-lg hover:bg-[#C39596] hover:text-white"
            >
              Cancel
            </button>

            <button
              type="submit"
               className="px-4 py-2 inline-flex items-center border text-white bg-[var(--color-regal-pink)] focus:ring-red-700 focus:border-red-500 rounded-lg hover:bg-red-700"
            >
              Confirm
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentCreateVoucher;
