import React from "react";
import { useReservationVoucherList } from "../hooks/useReservationVoucherList";
import ReservationVoucherListRow from "./ReservationVoucherListRow";
import { ImSpinner3 } from "react-icons/im";
import NotFoundData from "../../common/components/NotFoundData";
import PaymentCreateVoucher from "./PaymentCreateVoucher";
import Pagination from "../../common/components/Pagination";
const ReservationVoucherListTable = () => {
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
    currentPage:page,
    totalPages,
    totalItems,  
  } = useReservationVoucherList();
const authData = JSON.parse(localStorage.getItem("authData") || "{}");

  // console.log("financeData is", financeData);
  // const filteredData = financeData?.filter((voucher) =>
  //   status === "Paid" ? voucher.isPaid : !voucher.isPaid
  // );
  // console.log("financeData is", filteredData);
  // console.log("activeStatus:", activeStatus);
  // console.log("financeData:", financeData);
  // console.log("selectedVouchers:", selectedVouchers);

  // console.log(selectedIds);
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

          {activeStatus === "Unpaid" && (
            <div>
          {authData?.response?.role !== "STAFF" && (  
    <button
      onClick={handlePaymentClick}
      disabled={selectedIds.length === 0}
      className="px-4 py-1.5 text-md font-medium transition-all rounded-lg font-serif bg-[#C39596] text-white shadow-xl"
    >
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
                <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 font-serif">
                  <th className="px-4  font-serif">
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
                  <th className="p-3 font-serif">No.</th>
                  <th className="p-3 font-serif">Voucher No.</th>
                  <th className="p-3 font-serif"> Date</th>
                  <th className="p-3 font-serif">Guest Name</th>
                  <th className="p-3 font-serif">Room No.</th>
                  <th className="p-3 font-serif">Price</th>
                  {activeStatus === "Unpaid" && (<th className="p-3 font-serif">Action</th>)}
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
                      no={page * size + idx + 1}
                      selectedIds={selectedIds}
                      handleCheckboxChange={handleCheckboxChange}
                      activeStatus={activeStatus}
                      authData={authData}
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
