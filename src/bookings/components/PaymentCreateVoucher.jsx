import React from "react";
import { useReservationVoucherList } from "../hooks/useReservationVoucherList";

const PaymentCreateVoucher = ({
  selectedIds,
  selectedVouchers,
  loadingPayment,
  handleCreatePayment,
  paymentPopup,
}) => {
  const { register, handleSubmit } = useReservationVoucherList();
  console.log("selectedVouchers, is", selectedVouchers);
  return (
    <div className="fixed inset-0 lg:left-[14%] z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm ">
      <div className="bg-white rounded-lg p-2 sm:p-2 w-[95%] sm:w-[90%] md:w-[700px] max-h-[90vh] ">
        <h2 className="text-lg sm:text-xl font-semibold mb-4">
          Pay for vouchers
        </h2>

        {loadingPayment ? (
          <div className="flex justify-center items-center py-10">
            <ImSpinner3 className="animate-spin text-[#C51114BD] size-10 sm:size-12" />
          </div>
        ) : (
          <div className="max-h-[300px] sm:max-h-[400px] overflow-y-auto overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm border-collapse bg-white shadow-md rounded-lg">
              <thead className="bg-[#C51114BD] text-white text-left sticky top-0 z-20">
                <tr>
                  <th className="p-3">Voucher No</th>
                  <th className="p-3">Date</th>
                  {/* <th className="p-3">ReservationId</th> */}
                  <th className="p-3">Guest Name</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Room No.</th>
                  <th className="p-3 text-right">Price</th>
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
                      <td className="p-3">{voucher.voucherNo}</td>
                      <td className="p-3">{voucher.date}</td>
                      {/* <td className="p-3">{voucher.reservationId}</td> */}
                      <td className="p-3">{voucher.guestName}</td>
                      <td className="p-3 text-center">{voucher.type}</td>
                      <td className="p-3 text-center">{voucher.roomNo}</td>
                      <td className="p-3 text-right">
                        {voucher.price.toLocaleString()}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>

            {/* Total */}
            <div className="flex justify-end mt-3 sticky bottom-0 bg-white py-3">
              <div className="flex items-center gap-2 px-4 py-2 border border-yellow-500 rounded-lg shadow-md text-sm sm:text-lg font-semibold">
                <span>Total:</span>
                <span>
                  {selectedVouchers
                    .filter((v) => selectedIds.includes(v.voucherNo))
                    .reduce((sum, v) => sum + v.price, 0)
                    .toLocaleString()}{" "}
                  MMK
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(handleCreatePayment)}>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <div className="flex  gap-1">
              <label className="text-sm font-medium">Payment Method</label>
              <select
                {...register("paymentMethod", { required: true })}
                className="w-full sm:w-[200px] h-11 rounded-lg p-2 border shadow-md"
              >
                <option value="">Select Pay Method</option>
                <option value="CASH">Cash</option>
                <option value="KPAY">KPay</option>
                <option value="DEPOSIT">Deposit</option>
                <option value="EXPEDIA">Expedia</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              {/* <label className="text-sm font-medium">Payment  Type</label> */}
              {/* <select
            {...register("incomeType", { required: true })}
            className="w-full sm:w-[200px] h-11 rounded-lg p-2 border shadow-md"
          >
            <option value="">Select Payment Type</option>
            <option value="ROOM_RENT">Room Rent</option>
            <option value="SERVICE_CHARGES">Service Charges</option>
            <option value="FOOD_CHARGES">Food Charges</option>
         
          </select> */}
              <input
                type="hidden"
                {...register("incomeType", { required: true })}
              />
            </div>

            <div className="flex  gap-1">
              <label className="text-sm font-medium">Note</label>
              <textarea
                {...register("note")}
                className="w-full sm:w-[200px] min-h-[60px] p-2 rounded-lg border shadow-md"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={() => paymentPopup.close()}
              className="px-4 py-2 border text-[#C39596] rounded-lg hover:bg-[#C39596] hover:text-white cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 text-white bg-[var(--color-regal-pink)] rounded-lg hover:bg-red-700 cursor-pointer"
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
