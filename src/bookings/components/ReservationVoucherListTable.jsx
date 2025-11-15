import React from "react";
import { useReservationVoucherList } from "../hooks/useReservationVoucherList";
import ReservationVoucherListRow from "./ReservationVoucherListRow";
import { ImSpinner3 } from "react-icons/im";
import NotFoundData from "../../common/components/NotFoundData";
const ReservationVoucherListTable = ({ status }) => {
  const {
    financeData,
    loading,
    selectedIds,
    handleSelectAll,
    handleCheckboxChange,
    activeStatus,
    setActiveStatus,
    showPaymentModal,
    setShowPaymentModal,
    handlePaymentClick,
    selectedVouchers,
    loadingPayment,
  } = useReservationVoucherList();
  // console.log("financeData is", financeData);
  // const filteredData = financeData?.filter((voucher) =>
  //   status === "Paid" ? voucher.isPaid : !voucher.isPaid
  // );
  // console.log("financeData is", filteredData);
  // console.log("activeStatus:", activeStatus);
  // console.log("financeData:", financeData);
  console.log("selectedVouchers:", selectedVouchers);

  console.log(selectedIds);
  return (
    <>
      {/* Payment method */}
      <div className="p-6 w-full">
        <h2 className="text-2xl font-medium font-serif py-6">Voucher List</h2>

        <div className="flex justify-between items-start  w-full">
          {/* Tabs */}
          <div className="flex gap-0">
            {/* Unpaid Button */}
            <button
              onClick={() => setActiveStatus("Unpaid")}
              className={`px-4 py-1.5 text-md font-medium transition-all rounded-s-lg shadow font-serif
        ${
          activeStatus === "Unpaid"
            ? "bg-[#C51114BD] text-white shadow-xl"
            : "bg-white text-[#b33e3e] shadow-md "
        }
      `}
            >
              Unpaid
            </button>
            {/* Paid Button */}
            <button
              onClick={() => setActiveStatus("Paid")}
              className={`px-4 py-1.5 text-md font-medium transition-all rounded-e-lg shadow font-serif
        ${
          activeStatus === "Paid"
            ? "bg-[#C51114BD] text-white shadow-xl"
            : "bg-white text-[#b33e3e] shadow-md "
        }
      `}
            >
              Paid
            </button>
          </div>

          <div>
            <button
              onClick={handlePaymentClick}
              disabled={selectedIds.length === 0}
              className={`px-4 py-1.5 text-md font-medium transition-all rounded-lg  font-serif bg-[#C39596] text-white shadow-xl  
      `}
            >
              Payment
            </button>
          </div>
        </div>

        {/* voucher popup */}
        {showPaymentModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center   bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-lg  p-6">
              <h2 className="text-xl font-semibold mb-4">Confirm Payment</h2>

              {loadingPayment ? (
                <div className="flex justify-center items-center py-10">
                  <ImSpinner3 className="animate-spin text-[#C51114BD] size-12" />
                </div>
              ) : (
                <div className="max-h-60 overflow-y-auto">
                  <table className="w-full text-sm border-collapse bg-white shadow-md rounded-lg">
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
                            <td className="p-3 font-serif">
                              {voucher.voucherNo}
                            </td>
                            <td className="p-3 font-serif">{voucher.date}</td>
                            <td className="p-3 font-serif">
                              {voucher.reservationId}
                            </td>
                            <td className="p-3 font-serif">
                              {voucher.guestName}
                            </td>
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
                  <div className="flex justify-end mt-4 font-semibold text-gray-800 text-lg">
                    <span className="font-serif">
                      Total:
                      {selectedVouchers
                        .filter((v) => selectedIds.includes(v.voucherNo))
                        .reduce((sum, v) => sum + v.price, 0)
                        .toLocaleString()}{" "}
                      MMK
                    </span>
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-[#C51114BD] text-white rounded hover:bg-[#C39596]">
                  Pay Now
                </button>
              </div>
            </div>
          </div>
        )}

        <div className=" w-full  py-6">
          <div className="overflow-x-auto shadow-md rounded  bg-white">
            <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
              <thead>
                <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 font-serif">
                  <th className="px-4  font-serif">
                    <input
                      type="checkbox"
                      className="size-3.5"
                      checked={
                        selectedIds.length === financeData?.length &&
                        financeData?.length > 0
                      }
                      onChange={() => handleSelectAll(financeData)}
                    />
                  </th>
                  <th className="p-3 font-serif">No.</th>
                  <th className="p-3 font-serif">Voucher No.</th>
                  <th className="p-3 font-serif"> Date</th>
                  <th className="p-3 font-serif">Guest Name</th>
                  <th className="p-3 font-serif">Room No.</th>
                  <th className="p-3 font-serif">Price</th>
                  <th className="p-3 font-serif">Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="11" className="py-10 text-center">
                      <ImSpinner3 className="size-12 animate-spin mx-auto text-[#C51114BD]" />
                    </td>
                  </tr>
                ) : financeData?.length > 0 ? (
                  Array.isArray(financeData) &&
                  financeData.map((voucher, idx) => (
                    <ReservationVoucherListRow
                      voucher={voucher}
                      key={voucher.id}
                      idx={idx}
                      selectedIds={selectedIds}
                      handleCheckboxChange={handleCheckboxChange}
                    />
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="11"
                      className="py-5 text-center text-[#C51114BD]"
                    >
                      <NotFoundData />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        <div className="flex justify-end items-center p-3 text-sm">
          <span>{`<< < 1 out of 1 > >>`}</span>
        </div>
      </div>
    </>
  );
};

export default ReservationVoucherListTable;
