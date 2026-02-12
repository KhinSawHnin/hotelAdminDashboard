import React from "react";
import { useEditGuest } from "../hooks/useEditGuest";
import { Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaRegCalendarAlt, FaSpinner } from "react-icons/fa";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import { Link } from "react-router-dom";
import { FaCamera } from "react-icons/fa";
const GuestEdit = () => {
  const {
    register,
    handleSubmit,
    isSubmitting,
    handleUpdateGuest,
    errors,
    setValue,
    currentGuest,
    isSending,
    control,
    navigate,
    handleStatusChange,
    preview,
    nrcPreview,
    handleLogoChange,
    handleNRCChange,
  } = useEditGuest();

  // console.log("currentGuest",currentGuest?.status)

  return (
    <div className="p-4 sm:p-4 md:p-6 lg:p-6 xl:p-6 mt-6 w-full flex flex-col md:mt-3  ">
      <div className="flex items-center gap-2 text-2xl font-medium  mb-6 ">
        <Link
          to="/dashboard/guests"
          className="text-2xl font-medium  hover:text-red-500 underline "
        >
          Guest Update
        </Link>
        <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
        <span className="text-gray-500 ">{currentGuest?.name || "None"}</span>
      </div>

      <form
        onSubmit={handleSubmit(handleUpdateGuest)}
        className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 md:p-10 w-full grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-6 pl-10"
      >
        {/* left Column */}
        <div className="flex flex-col gap-6 pl-6">
          {/* Image Upload */}
          <label
            htmlFor="guest-image"
            className="flex flex-col items-center justify-center bg-gray-300 rounded-xl 
                                        lg:w-[200px] xl:w-[270px] h-32 w-[160px] sm:h-48 md:h-52 md:w-[380px] 
                                        lg:h-[150px] cursor-pointer"
          >
            {preview ? (
              <img
                src={preview}
                alt="guest image preview"
                className="h-full w-full object-cover rounded-xl"
              />
            ) : (
              <>
                <FaCamera className="w-8 h-8 text-gray-500" />
                <div className="text-center mt-2 text-gray-600 text-xs">
                  please upload an image
                </div>
              </>
            )}

            <input
              id="guest-image"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleLogoChange}
            />
          </label>

          {/* Name */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 ">
            <label className="w-full sm:w-32 text-gray-700 ">Name<span className="text-red-500"> *</span></label>
            <input
              type="text"
              {...register("name", { required: "Name is required" })}
              defaultValue={currentGuest?.name}
              placeholder="Please Enter a Name"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div>
       

          {/* Phone*/}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 ">
            <label className="w-full  sm:w-32 text-gray-700">Phone<span className="text-red-500"> *</span></label>
            <input
              type="phone"
              {...register("phone")}
              defaultValue={currentGuest?.phone}
              placeholder="Please Enter phone"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div>
             {/* NRC */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 ">
            <label className="w-full sm:w-32 text-gray-700">NRC<span className="text-red-500"> *</span></label>
            <input
              type="text"
              {...register("nrc", { required: "Nrc is required" })}
              defaultValue={currentGuest?.nrc}
              placeholder="Please Enter nrc"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div>

          {/* occupation */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 ">
            <label className="w-full  sm:w-32 text-gray-700">Occupation</label>
            <input
              type="text"
              {...register("occupation")}
              defaultValue={currentGuest?.occupation}
              placeholder="Please Enter a Occupation"
              className="w-[200px] border lg:w-[242px] md:w-[180px]  rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div>
          {/* NRC */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-20 lg:gap-4 xl:gap-4 ">
            <label className="w-full sm:w-32 lg:w-14 xl:w-28 md:w-36 text-gray-700">
              NRC Image
            </label>
            <label
              htmlFor="nrc-image"
              className="flex flex-col items-center justify-center bg-gray-300 rounded-md w-64 h-16
                    cursor-pointer"
            >
              {nrcPreview ? (
                <img
                  src={nrcPreview}
                  alt="staff image preview"
                  className="w-full h-full object-cover object-center rounded-xl"
                />
              ) : (
                <>
                  <FaCamera className="size-4 text-gray-500" />
                  <div className="text-center mt-2 text-gray-600 text-xs">
                    please upload an NRC image
                  </div>
                </>
              )}

              <input
                id="nrc-image"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleNRCChange}
              />
            </label>
          </div>
        </div>

        {/* Right Column */}

        <div className="flex flex-col gap-2 sm:gap-6">
             {/* Email */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 ">
            <label className="w-full sm:w-32 text-gray-700">Email</label>
            <input
              type="email"
              {...register("email")}
              defaultValue={currentGuest?.email}
              placeholder="Please Enter an Email"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div>
       
          {/* Address */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-32 text-gray-700 ">Address</label>
            <textarea
              type="text"
              {...register("address")}
              defaultValue={currentGuest?.address}
              placeholder="Please Enter a address"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2  shadow-sm focus:ring-2 focus:ring-red-300"
            />
            {errors.address && (
              <span className="text-red-500 text-xs mt-1 sm:mt-0">
                {errors.address.message}
              </span>
            )}
          </div>

          {/* Date of Birth */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 lg:gap-8 xl:gap-14 sm:gap-4">
            <label className="text-base text-gray-700 ">Date of Birth</label>
            <div className="relative w-48 ">
              <Controller
                name="birthDate"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    placeholderText="Select Date"
                    selected={field.value}
                    onChange={(date) => field.onChange(date)}
                    showMonthDropdown
                      showYearDropdown
                       dropdownMode="select"
                      dateFormat="MM/dd/yyyy"
                      yearDropdownItemNumber={100}
                      scrollableYearDropdown
                    className=" border lg:w-[210px] md:w-[180px] w-[200px] xl:w-[240px] rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                  />
                )}
              />
              {/* Calendar Icon */}
              <FaRegCalendarAlt className="absolute right-0 md:right-3 xl:right-0 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>

          {/* Passport*/}
          {/* <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full  sm:w-32 text-gray-700 ">Passport</label>
            <input
              type="text"
              {...register("passport")}
              defaultValue={currentGuest?.passport}
              placeholder="Please Enter a Passport"
              className="w-[200px] border lg:w-[242px] md:w-[180px]  rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div> */}

          {/* maritalStatus */}

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-32 text-gray-700 ">Marital Status</label>
            <select
              {...register("maritalStatus")}
              defaultValue={currentGuest?.maritalStatus}
              className="w-[200px] border lg:w-[242px] md:w-[180px] rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            >
              <option value="">Select Marital Status</option>
              <option value="single">Single</option>
              <option value="married">Married</option>
            </select>
          </div>

            {/* Status */}

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-32 text-gray-700 ">Status</label>
            <select
              {...register("status")}
              defaultValue={currentGuest?.status}
              className="w-[200px] border lg:w-[242px] md:w-[180px] rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            >
              <option value="GOOD">GOOD</option>
                    <option value="WARNING">WARNING</option>
                    <option value="BLACKLIST">BLACKLIST</option>
            </select>
          </div>


          {/* Note*/}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 ">
            <label className="w-full  sm:w-32 text-gray-700">Note</label>

            <textarea
              type="text"
              {...register("notes")}
              placeholder="Please Enter a address"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2  shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div>

          {/* Confirm Button */}
          <div className="flex justify-center  gap-4 mt-4 ">
            <button
              type="button"
              className="w-[100px] border rounded-md px-6 py-2 text-regal-pink focus:ring-regal-pink focus:border-regal-pink cursor-pointer"
              onClick={() => navigate("/dashboard/guests")}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-[100px] border  inline-flex justify-center items-center text-center rounded-md px-3 py-2 text-white bg-regal-pink focus:ring-red-700 focus:border-red-500"
            >
              Update{" "}
              {isSubmitting && (
                <FaSpinner className="animate-spin ml-2  size-6" />
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default GuestEdit;
