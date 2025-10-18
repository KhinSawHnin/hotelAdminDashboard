import React from "react";
import { useReservationDetail } from "../hooks/useReservationDetail";
import { Link } from "react-router-dom";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import { formatCreatedAt } from "../../utils/date";
import { useCheckoutRoomChange } from "../hooks/useCheckoutRoomChange";

const ReservationDetail = () => {
  const { currentReservation } = useReservationDetail();

  const { onCheckout, checkoutData } = useCheckoutRoomChange();

  return (
    <div className="p-6 w-full">
      {/* Header */}
      <div className="flex items-center gap-2 text-2xl font-medium font-serif mb-6">
        <Link
          to="/dashboard/reservation"
          className="text-2xl font-medium font-serif hover:text-red-500 underline"
        >
          Reservation Overview
        </Link>
        <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
        <span className="text-gray-600 font-serif">
          {currentReservation?.guestDetails?.name || "None"}
        </span>
      </div>
      {/* Header Section */}
      <div className="flex justify-between items-center bg-gray-50 px-6 py-4">
        <h1 className="text-lg font-semibold text-gray-800">
          Reservation Details
        </h1>
        <div className="flex gap-3">
          <button
            // onClick={() =>
            //   handleChangeRoom(currentReservation?.id, 3)
            // }
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
          >
            Change Room
          </button>
          <button
            // onClick={onCheckout}
            onClick={() => {
              onCheckout();
              console.log("Button clicked, checkoutData:", checkoutData);
            }}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
          >
            Checkout
          </button>
          {/* {checkoutData?.response && (
        <p className="mt-2 text-green-600">{checkoutData.response}</p>
      )} */}
        </div>
      </div>

      {/* Main Card */}
      <div className="space-y-4 bg-white shadow-2xl py-5 rounded-lg">
        <div className="flex justify-between mb-6">
          {/* Left Column */}
          <div className="w-1/2 px-6">
            <h2 className="text-base font-serif text-red-600 border-l-4 border-red-400 pl-2 mb-4">
              Room Properties
            </h2>

            <div className="space-y-4">
              {[
                {
                  label: "No",
                  value: currentReservation?.roomDetails?.no || "None",
                },
                {
                  label: "Current Status",
                  value:
                    currentReservation?.roomDetails?.currentStatus || "None",
                  highlight: true,
                },
                {
                  label: "Base Price",
                  value: currentReservation?.roomDetails?.basePrice || "None",
                },
                {
                  label: "Add On Price",
                  value: currentReservation?.roomDetails?.addOnPrice || "None",
                },
                {
                  label: "Capacity",
                  value: currentReservation?.roomDetails?.capacity || "None",
                },
                {
                  label: "Floor",
                  value: currentReservation?.roomDetails?.floor || "None",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center py-3  border-gray-100 last:border-0"
                >
                  <span className="text-gray-700 font-medium font-serif">
                    {item.label}
                  </span>
                  {/* <span className="text-black text-base font-serif"> */}
                  <span
                    className={`text-base font-serif ${
                      {
                        AVAILABLE: "text-green-600 ",
                        NORMAL_STAY: "text-sky-500 ",
                        LONG_STAY: "text-yellow-600 ",
                        IN_SERVICE: "text-pink-600 ",
                      }[item.value] || "text-black"
                    }`}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Middle Column */}
          <div className="w-1/2 px-6">
            <h2 className="text-base font-serif text-red-600 border-l-4 border-red-400 pl-2 mb-4">
              Guest Properties
            </h2>

            <div className="space-y-4">
              {[
                {
                  label: "Name",
                  value: currentReservation?.guestDetails?.name || "None",
                },
                {
                  label: "Email",
                  value: currentReservation?.guestDetails?.email || "None",
                },
                {
                  label: "Phone",
                  value: currentReservation?.guestDetails?.phone || "None",
                },
                {
                  label: "Passport",
                  value: currentReservation?.guestDetails?.passport || "None",
                },
                {
                  label: "NRC",
                  value: currentReservation?.guestDetails?.nrc || "None",
                },
                {
                  label: "Address",
                  value: currentReservation?.guestDetails?.address || "None",
                },
                {
                  label: "Occupation",
                  value: currentReservation?.guestDetails?.occupation || "None",
                },
                {
                  label: "Marital Status",
                  value:
                    currentReservation?.guestDetails?.maritalStatus || "None",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center py-3 border-gray-100 last:border-0"
                >
                  <span className="text-gray-700 font-medium font-serif">
                    {item.label}
                  </span>
                  <span
                    className={`text-black text-base font-serif ${
                      item.color || ""
                    }`}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
          {/* Right Column */}

          <div className="w-1/2 px-6">
            <h2 className="text-base font-serif text-red-600 border-l-4 border-red-400 pl-2 mb-4">
              Reservation Properties
            </h2>

            <div className="space-y-4">
              {[
                {
                  label: "Stay Type",
                  value: currentReservation?.stayType || "None",
                  highlightColor: true,
                },
                {
                  label: "No Of Guests",
                  value: currentReservation?.noOfGuests || "None",
                },
                {
                  label: "Days Of Stay",
                  value: currentReservation?.daysOfStay || "None",
                },
                {
                  label: "CheckIn Time",
                  value:
                    formatCreatedAt(currentReservation?.checkInTime) || "None",
                },
                {
                  label: "CheckOut Time",
                  value:
                    formatCreatedAt(currentReservation?.checkOutTime) || "None",
                },
                {
                  label: "Registered Staff",
                  value: currentReservation?.registeredStaff || "None",
                },
                {
                  label: "Price Per Night",
                  value: currentReservation?.pricePerNight || "None",
                },
                {
                  label: "Deposit Amount",
                  value: currentReservation?.depositAmount || "None",
                },
                {
                  label: "Total Price",
                  value: currentReservation?.totalPrice || "None",
                },
                {
                  label: "Paid Price",
                  value: currentReservation?.paidPrice || "None",
                },
                {
                  label: "Left Price",
                  value: currentReservation?.leftPrice || "None",
                  highlight: true,
                },
              ].map((item, idx) => {
                // color logic mapping
                const colorClass =
                  {
                    NORMAL: "text-sky-500 ",
                    LONG: "text-yellow-600 ",
                  }[item.value] ||
                  (item.highlight ? "text-red-600 font-bold" : "text-black");

                const bgClass = item.highlight
                  ? "bg-red-50"
                  : idx >= 6
                  ? "bg-gray-50"
                  : "";

                return (
                  <div
                    key={idx}
                    className={`flex justify-between items-center py-2 px-3 rounded-md transition-colors ${bgClass}`}
                  >
                    <span className="text-gray-700 font-medium font-serif">
                      {item.label}
                    </span>
                    <span className={`text-base font-serif ${colorClass}`}>
                      {item.value}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationDetail;
