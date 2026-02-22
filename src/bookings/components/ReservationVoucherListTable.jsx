import React from "react";
import { useReservationVoucherList } from "../hooks/useReservationVoucherList";
import ReservationVoucherListRow from "./ReservationVoucherListRow";
import { ImSpinner3 } from "react-icons/im";
import NotFoundData from "../../common/components/NotFoundData";
import PaymentCreateVoucher from "./PaymentCreateVoucher";
import Pagination from "../../common/components/Pagination";
import { HiOutlineCreditCard } from "react-icons/hi2";
import { LiaListAlt } from "react-icons/lia";

import { HiOutlineTicket } from "react-icons/hi";
import { useReservationDetail } from "../hooks/useReservationDetail";
import CreateAddVoucherPopup from "./CreateAddVoucherPopup";
import { useEditVoucher } from "../hooks/useEditVoucher";
import { IoIosListBox } from "react-icons/io";
import { formatMyanmarDateTime } from "../../utils/date";
const ReservationVoucherListTable = () => {
  const { currentReservation, hideActionButtons } = useReservationDetail();
  const {
    staySegments,
    financeData,
    loading,
    selectedIds,
    // handleSelectAll,
    handleCheckboxChange,
    activeStatus,
    setActiveStatus,
    handlePaymentClick,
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
  } = useReservationVoucherList(currentReservation);

  // console.log("financeData",financeData)
  // console.log("segment",staySegments)
  // console.log("Active:", activeStatus);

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

  console.log("Active Status:", activeStatus);
  console.log("financeData:", financeData);
  // console.log("Normalized vouchers:", vouchers);

  return (
    <>
      {/* Payment method */}
      <div className="p-6 w-full">
        {/* <h2 className="text-2xl font-medium  py-6">Voucher List</h2> */}

        <div className="flex justify-between items-start  w-full">
          {/* Tabs */}
          <div className="flex items-center gap-4">
            {/* stay */}
            <button
              onClick={() => setActiveStatus("Stay")}
              //               onClick={() => {
              //   console.log("Click Unpaid Tab");
              //   handleTabChange("Unpaid");
              //   console.log("activeStatus after click:", "Unpaid");
              // }}
              className={` group flex items-center gap-1.5 cursor-pointer px-3 py-1.5 text-sm font-bold
                  rounded-lg transition-all duration-200

              ${
                activeStatus === "Stay"
                  ? "text-[#0e11d4] underline underline-offset-4"
                  : "text-gray-500 hover:text-[#C39596]"
              } `}
            >
              <LiaListAlt className="w-5 h-5" />
              Stay Segment List
            </button>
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
              <IoIosListBox className="w-5 h-5" />
              Voucher List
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
              <HiOutlineCreditCard className="w-5 h-5" />
              Payment List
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

          {/* {activeStatus === "Unpaid" && (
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
          )} */}
        </div>

        {/* voucher popup */}

        <div className=" w-full  py-6">
          <div className="overflow-x-auto shadow-md rounded  bg-white">
            <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
              <thead>
                <tr className="bg-regal-pink opacity-80 text-white text-left">
                  {activeStatus === "Stay" ? (
                    <>
                      {/* <th className="p-3">No</th> */}
                      <th className="p-3">From Date Time</th>
                      <th className="p-3">To Date Time</th>
                      {/* <th className="p-3">Days</th> */}
                      <th className="p-3">
                        {currentReservation?.stayType === "SECTION"
                          ? "Hours of Stay"
                          : currentReservation?.stayType === "NORMAL" ||
                              currentReservation?.stayType === "LONG"
                            ? "Days"
                            : "Price"}
                      </th>
                      <th className="p-3">Room</th>
                      <th className="p-3">Guests</th>
                      <th className="p-3">
                        {currentReservation?.stayType === "SECTION"
                          ? "Price Per Section"
                          : currentReservation?.stayType === "NORMAL" ||
                              currentReservation?.stayType === "LONG"
                            ? "Price Per Night"
                            : "Price"}
                      </th>
                      <th className="p-3">Total Price</th>
                    </>
                  ) : (
                    <>
                      <th className="px-4"></th>
                      <th className="p-3">Payment Type</th>
                      <th className="p-3">Date</th>
                      <th className="p-3">Guest Name</th>
                      <th className="p-3">Discount</th>

                      <th className="p-3">Paid Price</th>
                      <th className="p-3">
                        {activeStatus === "Unpaid" ? "Left Price" : ""}
                      </th>
                      <th className="p-3">
                        {activeStatus === "Unpaid"
                          ? "Action"
                          : "Payment Refund"}
                      </th>
                      {activeStatus === "Paid" && (
                        <th className="p-3">Action</th>
                      )}
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="8" className="py-10 text-center">
                      <ImSpinner3 className="size-12 animate-spin mx-auto text-[#C51114BD]" />
                    </td>
                  </tr>
                ) : activeStatus === "Stay" ? (
                  staySegments?.length > 0 ? (
                    staySegments.map((segment) => (
                      <tr
                        key={segment.id}
                        className="hover:bg-gray-100 h-[50px] text-black"
                      >
                        {/* <td className="p-3">{idx + 1}</td> */}
                        <td className="p-4">
                          {formatMyanmarDateTime(segment.fromDateTime)}
                        </td>
                        <td className="p-4">
                          {formatMyanmarDateTime(segment.toDateTime)}
                        </td>
                        <td className="p-4">
                          {currentReservation?.stayType === "SECTION"
                            ? segment.hoursOfStay
                            : segment.daysOfStay}
                        </td>
                        <td className="p-4">{segment.roomId}</td>
                        <td className="p-4">{segment.noOfGuests}</td>
                        <td className="p-4">{segment.pricePerUnit} MMK</td>
                        <td className="p-4 font-semibold">
                          {segment.totalPrice} MMK
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="py-5 text-center">
                        <NotFoundData />
                      </td>
                    </tr>
                  )
                ) : financeData?.length > 0 ? (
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
                      handlePaymentClick={handlePaymentClick}
                    />
                  ))
                ) : (
                  <tr>
                    <td colSpan="11" className="py-5 text-center">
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
