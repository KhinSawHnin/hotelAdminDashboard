import React from "react";

import { FaSearch } from "react-icons/fa";

import { Link } from "react-router-dom";
import { useReservationList } from "../hooks/useReservationList";
import { BiX } from "react-icons/bi";
const ReservationList = () => {
  const authData = JSON.parse(localStorage.getItem("authData") || "{}");

  const {
    handleInputChange,
    clearSearchInput,
    params,
    searchRef,
  } = useReservationList();
  return (
    <div className="flex justify-between items-start mt-6 px-5 pt-6 w-full">
      {/* Tabs */}
      <div className="flex gap-0">
        <Link
          to={"/dashboard/reservation"}
          className={`px-4 py-1.5 text-md font-medium transition-all rounded-s-lg shadow  ${
            location.pathname === "/dashboard/reservation"
              ? "bg-regal-pink opacity-80  text-white shadow-xl"
              : "bg-white text-[#b33e3e] shadow-md "
          }`}
        >
          Reservation List
        </Link>

        <Link
          to={
            authData.response?.role !== "STAFF"
              ? "/dashboard/reservation_register"
              : "#"
          }
          className={`px-4 py-1.5 text-md font-medium transition-all rounded-e-lg shadow  ${
            location.pathname === "/dashboard/reservation_register"
              ? "bg-regal-pink opacity-80  text-white shadow-xl "
              : "bg-white text-[#b33e3e]  shadow-md"
          }`}
        >
          Reservation Register
        </Link>
      </div>
      {location.pathname === "/dashboard/reservation" && (
        <div className="flex justify-between items-start mb-4">
          <div /> {/* Placeholder for left side */}
          <div className="flex flex-col items-end gap-6">
            <div className="relative">
              <input
                onChange={handleInputChange}
                ref={searchRef}
                type="text"
                placeholder="Search. . ."
                className="border-b w-[200px] px-3 py-1 focus:outline-none text-[#C51114BD] placeholder:text-[#C51114BD]"
              />
              {params.get("query") ? (
                <span
                  onClick={clearSearchInput}
                  className="absolute right-1 top-1 cursor-pointer"
                >
                  <BiX className="size-5 text-red-500 dark:text-stone-400" />
                </span>
              ) : (
                <FaSearch className="absolute right-2 top-2 text-[#C51114BD] text-sm" />
              )}
            </div>
            <div>
              {/* <div className="flex gap-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                
                  <div className="relative w-full sm:w-40 md:w-48">
                    <Controller
                      name="startDate"
                      control={control}
                      render={({ field }) => (
                        <DatePicker
                          placeholderText="Start Date"
                          selected={field.value}
                          onChange={field.onChange}
                          dateFormat="MM/dd/yyyy"
                          className="w-full rounded-lg border p-2 pr-10 shadow-sm focus:ring-2 focus:ring-red-300"
                        />
                      )}
                    />
                    <FaRegCalendarAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                  </div>

                 
                  <div className="relative w-full sm:w-40 md:w-48">
                    <Controller
                      name="endDate"
                      control={control}
                      render={({ field }) => (
                        <DatePicker
                          placeholderText="End Date"
                          selected={field.value}
                          onChange={field.onChange}
                          dateFormat="MM/dd/yyyy"
                          className="w-full rounded-lg border p-2 pr-10 shadow-sm focus:ring-2 focus:ring-red-300"
                        />
                      )}
                    />
                    <FaRegCalendarAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                  </div>
                </div>
              
              </div> */}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReservationList;
