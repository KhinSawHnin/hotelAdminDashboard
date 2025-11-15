import React from "react";
import { useReservationVoucherList } from "../hooks/useReservationVoucherList";
import ReservationVoucherListRow from "./ReservationVoucherListRow";
import { ImSpinner3 } from "react-icons/im";
import NotFoundData from "../../common/components/NotFoundData";
const ReservationVoucherListTable = ({ status }) => {
  const { financeData, loading, selectedIds,
 handleSelectAll, handleCheckboxChange } = useReservationVoucherList();
  // console.log("financeData is", financeData);
  const filteredData = financeData?.filter((voucher) =>
    status === "Paid" ? voucher.isPaid : !voucher.isPaid
  );

  // console.log(selectedIds);
  return (
    <div className=" w-full  py-6">
      <div className="overflow-x-auto shadow-md rounded  bg-white">
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 font-serif">
              <th className="px-4  font-serif">
                 <input
                 type="checkbox"
                 className="size-3.5"
              checked={selectedIds.length === filteredData?.length && filteredData?.length > 0}
              onChange={() => handleSelectAll(filteredData)}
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
            ) : filteredData?.length > 0 ? (
              Array.isArray(filteredData) &&
              filteredData.map((voucher, idx) => (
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
                <td colSpan="11" className="py-5 text-center text-[#C51114BD]">
                  <NotFoundData />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="flex justify-end items-center p-3 text-sm">
        <span>{`<< < 1 out of 1 > >>`}</span>
      </div>
    </div>
  );
};

export default ReservationVoucherListTable;
