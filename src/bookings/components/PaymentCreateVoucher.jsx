import React from "react";
import { useReservationVoucherList } from "../hooks/useReservationVoucherList";

const PaymentCreateVoucher = ({
  selectedIds,
  selectedVouchers,
  loadingPayment,
  setShowPaymentModal,
 
}) => {
 
   const {

    register,
    handleSubmit,
   handleCreatePayment
  } = useReservationVoucherList();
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
                  <th className="p-3 font-serif">Voucher No</th>
                  <th className="p-3 font-serif">Date</th>
                  <th className="p-3 font-serif">ReservationId</th>
                  <th className="p-3 font-serif">Guest Name</th>
                  <th className="p-3 font-serif">Room No.</th>
                  <th className="p-3 font-serif">Price (MMK)</th>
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
                      <td className="p-3 font-serif">{voucher.voucherNo}</td>
                      <td className="p-3 font-serif">{voucher.date}</td>
                      <td className="p-3 font-serif">
                        {voucher.reservationId}
                      </td>
                      <td className="p-3 font-serif">{voucher.guestName}</td>
                      <td className="p-3 font-serif text-center">
                        {voucher.roomNo}
                      </td>
                      <td className="p-3 font-serif text-right">
                        {voucher.price.toLocaleString()}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
            {/* Total Price above buttons */}
            <div className="flex justify-end  font-semibold text-gray-800 text-lg sticky bottom-0 z-10">
              <span className="font-serif bg-gray-200 p-2 border ">
                Total:
                {selectedVouchers
                  .filter((v) => selectedIds.includes(v.voucherNo))
                  .reduce((sum, v) => sum + v.price, 0)
                  .toLocaleString()}
                MMK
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
                  className="px-4 py-2 bg-gray-300 rounded"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-[#C51114BD] text-white rounded"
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
