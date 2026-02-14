import React, { useState } from "react";
import { useGuestDetail } from "../hooks/useGuestsDetail";
import { Link } from "react-router-dom";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import image from "../../assets/images.png";
import nrc from "../../assets/Nrc.jpg";
import { useEditGuest } from "../hooks/useEditGuest";
import { BiX } from "react-icons/bi";

const GuestDetail = () => {
  const { currentGuest, handleStatusChange, isSending } = useGuestDetail();
  const authData = JSON.parse(localStorage.getItem("authData") || "{}");

   const [imgPreview,setImgPreview]=useState(false);
    const [nrcImgPreview, setImgNrcPreview]=useState(false);
  return (
    <div className="p-6 w-full">
      {/* Header */}
      <div className="flex items-center gap-2 text-2xl font-medium  mb-6">
        <Link
          to="/dashboard/guests"
          className="text-2xl font-medium  hover:text-red-500 underline"
        >
          Guest Overview
        </Link>
        <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
        <span className="text-gray-600 ">{currentGuest?.name || "None"}</span>
      </div>

      {/* Main Card */}
      <div className="space-y-4 bg-white shadow-2xl py-5 rounded-lg">
        <div className="flex justify-between mb-6 divide-x divide-gray-600">
          {/* Left Column */}
          <div className="w-1/2 px-6">
            <h2 className="text-base  text-red-600 border-l-4 border-red-400 pl-2 mb-4">
              Guest Properties
            </h2>

            <div className="space-y-4">
              {/* <div className="flex justify-start mb-6">
                <img
                  src={currentGuest?.photoUrl || image}
                  className="w-32 h-20 rounded-md object-cover border"
                  alt="Guest"
                />
              </div> */}
              <>
                {/* Small image */}
                <div className="flex justify-start mb-6">
                  <img
                    src={currentGuest?.photoUrl || image}
                    className="w-32 h-20 rounded-md object-cover border cursor-pointer"
                    alt="Guest"
                    onClick={() => setImgPreview(true )}
                  />
                </div>

                {/* Preview Modal */}
                {imgPreview && (
                  <div
                    className="fixed inset-0  bg-opacity-20 backdrop-blur-sm flex items-center justify-center z-50"
                    onClick={() => setImgPreview(false)}
                  >
                    <div
                      className="relative max-w-3xl max-h-[80vh] p-4"
                      onClick={(e) => e.stopPropagation()} // prevent closing on image click
                    >
                      <img
                        src={currentGuest?.photoUrl || image}
                        alt="Preview"
                        className="w-full h-auto rounded-md object-contain shadow-lg"
                      />
                      <button
                        onClick={() => setImgPreview(false)}
                        className="absolute top-2 right-2 text-white text-xl font-bold bg-red-500 rounded-full w-8 h-8 flex items-center justify-center"
                      >
                        <BiX className="size-5" />
                      </button>
                    </div>
                  </div>
                )}
              </>

              {[
                { label: "Name", value: currentGuest?.name || "None" },
                { label: "Email", value: currentGuest?.email || "None" },
                { label: "Phone", value: currentGuest?.phone || "None" },
                // { label: "Passport", value: currentGuest?.passport || "None" },
                { label: "NRC Or Passport", value: currentGuest?.nrc || "None" },
                { label: "Status", value: currentGuest?.status || "None" },
              ].map((item, idx) => {
                // Determine color for status dynamically
                let colorClass = "";
                if (item.label === "Status") {
                  switch (item.value) {
                    case "GOOD":
                      colorClass = "text-green-600 font-semibold";
                      break;
                    case "WARNING":
                      colorClass = "text-yellow-600 font-semibold";
                      break;
                    case "BLACKLIST":
                      colorClass = "text-red-600 font-semibold";
                      break;
                    default:
                      colorClass = "text-gray-500";
                  }
                }

                return (
                  <div
                    key={idx}
                    className="flex justify-between items-center py-3  border-gray-100 "
                  >
                    <span className="text-gray-700 font-medium">
                      {item.label}
                    </span>
                    <span className={`text-base ${colorClass}`}>
                      {item.value}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column */}
          <div className="w-1/2 px-6">
            <h2 className="text-base  text-red-600 border-l-4 border-red-400 pl-2 mb-4">
              Guest Properties
            </h2>

            <div className="space-y-4">
              <>
                {/* Small image */}
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={currentGuest?.nrcUrl || nrc}
                    className="w-32 h-20 rounded-md object-cover border cursor-pointer"
                    alt="Staff"
                    onClick={() => setImgNrcPreview(true )}
                  />
                </div>

                {/* Preview Modal */}
                {nrcImgPreview && (
                  <div
                    className="fixed inset-0  bg-opacity-20 backdrop-blur-sm flex items-center justify-center z-50"
                    onClick={() => setImgNrcPreview(false)}
                  >
                    <div
                      className="relative max-w-3xl max-h-[80vh] p-4"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <img
                        src={currentGuest?.nrcUrl || nrc}
                        alt="Preview"
                        className="w-full h-auto rounded-md object-contain shadow-lg"
                      />
                      <button
                        onClick={() => setImgNrcPreview(false)}
                        className="absolute top-2 right-2 text-white text-xl font-bold bg-red-500 rounded-full w-8 h-8 flex items-center justify-center"
                      >
                        <BiX className="size-5" />
                      </button>
                    </div>
                  </div>
                )}
              </>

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
                  <span className="text-gray-700 font-medium ">
                    {item.label}
                  </span>
                  <span className="text-black text-base ">{item.value}</span>
                </div>
              ))}
            </div>
            {authData?.response.role !== "STAFF" && (
              <div className="mt-6 flex items-center gap-4 max-w-sm">
                {/* Label */}
                <label
                  htmlFor="guest-status"
                  className="w-43 text-gray-700 font-medium text-sm"
                >
                  Choose Guest Status
                </label>

                {/* Select */}
                <div className="relative flex-1">
                  <select
                    id="guest-status"
                    value={currentGuest?.status}
                    onChange={(e) =>
                      handleStatusChange(currentGuest.id, e.target.value)
                    }
                    disabled={isSending}
                    className=" px-4 py-2 pr-10 rounded-lg border border-gray-300 bg-white text-gray-900 font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-400 transition-colors"
                  >
                    <option value="GOOD">GOOD</option>
                    <option value="WARNING">WARNING</option>
                    <option value="BLACKLIST">BLACKLIST</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuestDetail;
