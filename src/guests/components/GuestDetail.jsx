import React from "react";
import { useGuestDetail } from "../hooks/useGuestsDetail";
import { Link } from "react-router-dom";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";

const GuestDetail = () => {
  const { currentGuest, handleStatusChange, isSending } = useGuestDetail();
const authData = JSON.parse(localStorage.getItem("authData") || "{}");
  return (
    <div className="p-6 w-full">
      {/* Header */}
      <div className="flex items-center gap-2 text-2xl font-medium font-serif mb-6">
        <Link
          to="/dashboard/guests"
          className="text-2xl font-medium font-serif hover:text-red-500 underline"
        >
          Guest Overview
        </Link>
        <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
        <span className="text-gray-600 font-serif">
          {currentGuest?.name || "None"}
        </span>
      </div>

      {/* Main Card */}
      <div className="space-y-4 bg-white shadow-2xl py-5 rounded-lg">
        <div className="flex justify-between mb-6 divide-x divide-gray-600">
          {/* Left Column */}
          <div className="w-1/2 px-6">
            <h2 className="text-base font-serif text-red-600 border-l-4 border-red-400 pl-2 mb-4">
              Guest Properties
            </h2>

            <div className="space-y-4">
              {[
                { label: "Name", value: currentGuest?.name || "None" },
                { label: "Email", value: currentGuest?.email || "None" },
                { label: "Phone", value: currentGuest?.phone || "None" },
                {
                  label: "Passport",
                  value: currentGuest?.passport || "None",
                  // color: "text-red-500",
                },
                { label: "NRC", value: currentGuest?.nrc || "None" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center py-3  border-gray-100 last:border-0"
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
              Guest Properties
            </h2>

            <div className="space-y-4">
              {[
                {
                  label: "Date Of Birth",
                  value: currentGuest?.birthDate || "None",
                },
                {
                  label: "Occupation",
                  value: currentGuest?.occupation || "None",
                },
                {
                  label: "Marital Status",
                  value: currentGuest?.maritalStatus || "None",
                },
                { label: "Address", value: currentGuest?.address || "None" },

                { label: "Notes", value: currentGuest?.notes || "None" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center py-3  border-gray-100 last:border-0"
                >
                  <span className="text-gray-700 font-medium font-serif">
                    {item.label}
                  </span>
                  <span className="text-black text-base font-serif">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
            {authData?.response.role !== "STAFF" && (
            <div className="flex gap-2 mt-6">
              <button
                disabled={isSending}
                onClick={() => handleStatusChange( currentGuest.id, "GOOD")}
                className="bg-green-500 text-white px-3 py-1 rounded cursor-pointer"
              >
                GOOD
              </button>

              <button
                disabled={isSending}
                 onClick={() => handleStatusChange( currentGuest.id, "WARNING")}
                className="bg-yellow-500 text-white px-3 py-1 rounded cursor-pointer"
              >
                WARNING
              </button>

              <button
                disabled={isSending}
                onClick={() => handleStatusChange( currentGuest.id, "BLACKLIST")}
                className="bg-red-500 text-white px-3 py-1 rounded cursor-pointer"
              >
                BLACKLIST
              </button>
              </div>
              )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuestDetail;
