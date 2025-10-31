import React from "react";
import { formatCreatedAt } from "../../utils/date";

const ReservationVoucherListRow = ({ voucher, idx }) => {
  return (
    <tr className={`hover:bg-gray-100 h-[50px] text-black`}>
      <td className="p-4 font-serif">{idx + 1}</td>

      <td className="p-4 font-serif">{voucher.voucherNo || "None"}</td>

      <td className="p-4 font-serif">
        {formatCreatedAt(voucher.date) || "None"}
      </td>

      <td className="p-4 font-serif">{voucher.guestName || "None"}</td>
      <td className="p-4 font-serif">{voucher.roomNo || "None"}</td>
      <td className="p-4 font-serif">{voucher.price || "None"}</td>
      <td className="p-4 font-serif text-start">
        <span
          className={`
      inline-block px-3 py-1 rounded-full font-medium mr-2
      ${
        voucher.isPaid === true
          ? "bg-green-100 text-green-800"
          : voucher.isPaid === false
          ? "bg-red-100 text-red-800"
          : "bg-gray-100 text-gray-700"
      }
    `}
        >
          {voucher.isPaid === true
            ? "Paid"
            : voucher.isPaid === false
            ? "Unpaid"
            : "None"}
        </span>
      </td>
    </tr>
  );
};

export default ReservationVoucherListRow;
