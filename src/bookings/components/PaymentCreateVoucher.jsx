import React from "react";
import { useReservationVoucherList } from "../hooks/useReservationVoucherList";
import { BiX } from "react-icons/bi";
import { IoIosAddCircleOutline } from "react-icons/io";

const PaymentCreateVoucher = ({
  selectedIds,
  selectedVouchers,
  loadingPayment,
  handleCreatePayment,
  paymentPopup,
  fields,
  append,
  remove,
  errors,
  watch,
  isSubmitting,
  payments,
  // selectedMethods,
}) => {
  const { register, handleSubmit } = useReservationVoucherList();
  const selectedMethods =
    watch("payments")
      ?.filter((p) => p?.paymentMethod)
      ?.map((p) => p.paymentMethod) || [];
  // console.log("selectedVouchers, is", selectedVouchers);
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
        
             <div className="flex justify-end  sticky bottom-0  py-3">
              <div className="flex items-center gap-2 px-4 py-2  rounded-lg  text-sm sm:text-lg font-semibold">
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
        <form
          onSubmit={handleSubmit(handleCreatePayment)}
          className="flex flex-col gap-6 p-6 pt-0 px-3  max-w-3xl mx-auto"
        >
          {/* Dynamic Payments */}
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => append({ paymentMethod: "", amount: "" })}
              className="justify-end flex gap-2 px-3 py-1 text-[var(--color-regal-pink)] hover:text-[#C39596] font-semibold text-sm transition mr-5"
            >
              <IoIosAddCircleOutline className="size-6" />
            </button>
            {fields.map((field, index) => {
              return (
                <div key={field.id} className="flex gap-5 items-center">
                  <label className="text-gray-700 font-medium text-sm">
                    Payment Method
                  </label>
                  <div>
                    <select
                      {...register(`payments.${index}.paymentMethod`, {
                        required: "Payment method is required",
                        validate: (value) => {
                          const duplicates = payments.filter(
                            (p, i) => p.paymentMethod === value && i !== index,
                          );

                          return (
                            duplicates.length === 0 ||
                            "Duplicate payment not allowed"
                          );
                        },
                      })}
                      className="w-full sm:w-[200px] h-11 rounded-lg p-2 border shadow-md"
                    >
                      <option value="">Select Method</option>
                      {["CASH", "KPAY", "DEPOSIT", "EXPEDIA"].map((method) => {
                        const isSelectedElsewhere = selectedMethods.some(
                          (m, i) => i !== index && m === method,
                        );

                        return (
                          <option
                            key={method}
                            value={method}
                            disabled={isSelectedElsewhere}
                          >
                            {isSelectedElsewhere
                              ? `${method} (Already selected)`
                              : method}
                          </option>
                        );
                      })}
                    </select>

                    {errors.payments?.[index]?.paymentMethod && (
                      <span className="text-red-600 text-sm">
                        {errors.payments[index].paymentMethod.message}
                      </span>
                    )}
                  </div>

                  <label className="text-sm text-gray-700 font-medium">
                    Amount
                  </label>
                  <input
                    type="number"
                    {...register(`payments.${index}.amount`, {
                      required: "Amount is required",
                    })}
                    placeholder="Amount"
                    className="w-full sm:w-[200px] h-11 rounded-lg p-2 border shadow-md"
                  />

                  {errors?.payments?.[index]?.amount && (
                    <span className="text-red-600 text-sm">
                      {errors.payments[index].amount.message}
                    </span>
                  )}

                  {fields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="text-red-500 hover:text-red-700 transition text-xl self-end"
                    >
                      <BiX />
                    </button>
                  )}
                </div>
              );
            })}
            {errors.payments?.root && (
              <div className="ml-4 mt-2">
                <span className="text-red-600 text-sm font-medium bg-red-50 px-3 py-1 rounded">
                  {errors.payments.root.message}
                </span>
              </div>
            )}
          </div>

          {/* Note */}

          <div className="grid grid-cols-2 gap-5 ">
            {/* Note - Full Width */}
            <div className="col-span-2 flex gap-3">
              <label className="w-28 text-sm text-gray-700 font-medium">
                Note
              </label>
              <textarea
                {...register("note")}
                placeholder="Add a note..."
                className="w-full min-h-[80px] p-2 rounded-lg border shadow-md mx-8"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 mt-6 mr-7">
            <button
              type="button"
              onClick={() => paymentPopup.close()}
              className="w-[100px] border rounded-md px-6 py-2 text-[#C39596] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-[100px] border  inline-flex justify-center items-center text-center rounded-md px-3 py-2 text-white bg-regal-pink focus:ring-red-700 focus:border-red-500 cursor-pointer"
            >
              Confirm
              {isSubmitting && (
                <FaSpinner className="animate-spin ml-2  size-6" />
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentCreateVoucher;
