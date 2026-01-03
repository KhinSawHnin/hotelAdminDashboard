import React from "react";
import { useReservationVoucherList } from "../hooks/useReservationVoucherList";
import ReservationVoucherListRow from "./ReservationVoucherListRow";
import { ImSpinner3 } from "react-icons/im";
import NotFoundData from "../../common/components/NotFoundData";
import PaymentCreateVoucher from "./PaymentCreateVoucher";
import Pagination from "../../common/components/Pagination";
import {
  HiOutlineCheckCircle,
  HiOutlineCreditCard,
  HiOutlineXCircle,
} from "react-icons/hi2";
import { HiOutlineTicket } from "react-icons/hi";
import { useReservationDetail } from "../hooks/useReservationDetail";
import CreateAddVoucherPopup from "./CreateAddVoucherPopup";
import { useEditVoucher } from "../hooks/useEditVoucher";
const ReservationVoucherListTable = () => {
  const { currentReservation, hideActionButtons } = useReservationDetail();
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
    setPage,
    size,
    setSize,
    currentPage: page,
    totalPages,
    totalItems,
    handleAddVoucherPopup,
    handleAddVoucherCancel,
    handelAddVoucher,
    addVoucherPopup,
    handleTabChange,
  } = useReservationVoucherList(currentReservation);

  // console.log("financeData",financeData)

  const authData = JSON.parse(localStorage.getItem("authData") || "{}");

  const {
    handleUpdateVoucher,
    handleUpdateVoucherPopup,
    handleUpdateVoucherCancel,
    updateVoucherPopup,
    register,
    handleSubmit,
  } = useEditVoucher();
  //  before the return
  const vouchers =
    activeStatus === "Paid" ? financeData?.vouchers || [] : financeData || [];

  //   console.log("Active Status:", activeStatus);
  // console.log("financeData:", financeData);
  // console.log("Normalized vouchers:", vouchers);

  return (
    <>
      {/* Payment method */}
      <div className="p-6 w-full">
        <h2 className="text-2xl font-medium  py-6">Voucher List</h2>

        <div className="flex justify-between items-start  w-full">
          {/* Tabs */}
          <div className="flex items-center gap-4">
            {/* Unpaid */}
            <button
              onClick={() => setActiveStatus("Unpaid")}
              //               onClick={() => {
              //   console.log("Click Unpaid Tab");
              //   handleTabChange("Unpaid");
              //   console.log("activeStatus after click:", "Unpaid");
              // }}
              className={` group flex items-center gap-1.5 cursor-pointer px-3 py-1.5 text-sm font-bold
                  rounded-lg transition-all duration-200

              ${
                activeStatus === "Unpaid"
                  ? "text-[#C51114] underline underline-offset-4"
                  : "text-gray-500 hover:text-[#C39596]"
              } `}
            >
              <HiOutlineXCircle className="w-5 h-5" />
              Unpaid
            </button>

            {/* Paid */}
            <button
              onClick={() => setActiveStatus("Paid")}
              className={`  group flex items-center gap-1.5   px-3 py-1.5  text-sm font-bold cursor-pointer
              rounded-lg transition-all duration-200

                ${
                  activeStatus === "Paid"
                    ? "text-emerald-600 underline underline-offset-4"
                    : "text-gray-500 hover:text-emerald-600"
                } `}
            >
              <HiOutlineCheckCircle className="w-5 h-5" />
              Paid
            </button>

            {authData?.response?.role !== "STAFF" && !hideActionButtons && (
              <>
                <button
                  onClick={() => handleAddVoucherPopup(currentReservation.id)}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-regal-pink 
             hover:bg-red-700 transition-all duration-200 rounded-lg shadow-md  cursor-pointer
             focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-1"
                >
                  <HiOutlineTicket className="w-5 h-5 transition-transform duration-300 group-hover:rotate-180" />
                  Add Voucher
                </button>

                {addVoucherPopup.isOpen && (
                  <CreateAddVoucherPopup
                    handleAddVoucherCancel={handleAddVoucherCancel}
                    handelAddVoucher={handelAddVoucher}
                    currentReservation={currentReservation}
                    register={register}
                    handleSubmit={handleSubmit}
                  />
                )}
              </>
            )}
          </div>

          {activeStatus === "Unpaid" && (
            <div>
              {authData?.response?.role !== "STAFF" && (
                <button
                  onClick={handlePaymentClick}
                  disabled={selectedIds.length === 0}
                  className="group flex items-center gap-2 px-3 py-1.5 text-sm font-bold
               text-red-600 rounded-lg transition-all duration-200 ease-in-out cursor-pointer hover:text-[#C39596] disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                  <HiOutlineCreditCard className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
                  Payment
                </button>
              )}
            </div>
          )}
        </div>

        {/* voucher popup */}
        {showPaymentModal && (
          <PaymentCreateVoucher
            selectedIds={selectedIds}
            selectedVouchers={selectedVouchers}
            loadingPayment={loadingPayment}
            setShowPaymentModal={setShowPaymentModal}
          />
        )}

        <div className=" w-full  py-6">
          <div className="overflow-x-auto shadow-md rounded  bg-white">
            <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
              <thead>
                <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 ">
                  <th className="px-4">
                    {activeStatus === "Unpaid" && (
                      <input
                        type="checkbox"
                        className="size-3.5"
                        checked={
                          selectedIds.length === financeData?.length &&
                          financeData?.length > 0
                        }
                        onChange={() => handleSelectAll(financeData)}
                      />
                    )}
                  </th>
                  <th className="p-3 ">No.</th>
                  <th className="p-3 ">Voucher No.</th>
                  <th className="p-3 "> Date</th>
                  <th className="p-3 ">Guest Name</th>
                  <th className="p-3 ">Room No.</th>
                  <th className="p-3 ">Price</th>
                  <th className="p-3">
                    {activeStatus === "Unpaid" ? "Action" : "Payment Refund"}
                  </th>
                </tr>
              </thead>
              {/* <tbody>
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
                      key={idx}
                      idx={idx}
                      no={page * size + idx + 1}
                      selectedIds={selectedIds}
                      handleCheckboxChange={handleCheckboxChange}
                      activeStatus={activeStatus}
                      authData={authData}
                      handleUpdateVoucherPopup={handleUpdateVoucherPopup}
                      currentReservation={currentReservation}
                      updateVoucherPopup={updateVoucherPopup}
                      handleUpdateVoucher={handleUpdateVoucher}
                      handleUpdateVoucherCancel={handleUpdateVoucherCancel}
                     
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
              </tbody> */}
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="11" className="py-10 text-center">
                      <ImSpinner3 className="size-12 animate-spin mx-auto text-[#C51114BD]" />
                    </td>
                  </tr>
                ) : vouchers.length > 0 ? (
                  vouchers.map((voucher, idx) => (
                    <ReservationVoucherListRow
                      key={voucher.voucherNo}
                      voucher={voucher}
                      idx={idx}
                      no={page * size + idx + 1}
                      selectedIds={activeStatus === "Unpaid" ? selectedIds : []} // only Unpaid selectable
                      handleCheckboxChange={
                        activeStatus === "Unpaid"
                          ? handleCheckboxChange
                          : () => {}
                      }
                      activeStatus={activeStatus}
                      authData={authData}
                      handleUpdateVoucherPopup={handleUpdateVoucherPopup}
                      currentReservation={currentReservation}
                      updateVoucherPopup={updateVoucherPopup}
                      handleUpdateVoucher={handleUpdateVoucher}
                      handleUpdateVoucherCancel={handleUpdateVoucherCancel}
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
        <div className="mt-2">
          <Pagination
            currentPage={page} // 0-based page index
            totalPages={totalPages} // total page count
            size={size} // items per page
            totalItems={totalItems} // total count of items
            handlePageChange={setPage} // page click handler
            handleLimitChange={setSize} // dropdown change handler
          />
        </div>
      </div>
    </>
  );
};

export default ReservationVoucherListTable;
