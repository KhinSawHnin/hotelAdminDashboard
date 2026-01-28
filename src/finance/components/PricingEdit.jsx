import React from "react";
import { usePricingEdit } from "../hooks/usePricingEdit";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import { Link } from "react-router-dom";
import { FaSpinner } from "react-icons/fa";

const PricingEdit = () => {
  const {
    currentPricingList,
    handleUpdatePricing,
    register,
    handleSubmit,
    isSubmitting,
    errors,
    navigate
  } = usePricingEdit();
  
  const ROOM_TYPES = ["SR1", "SR2", "DR1", "FR1"];

  console.log("currentSPricingList", currentPricingList);

  return (
    <div className="mx-6 py-5">
      <div className="flex items-center gap-2 text-2xl font-medium  mb-6 xl:py-6 lg:py-2 ">
        <Link
          to="/dashboard/pricing_list"
          className="text-2xl font-medium  hover:text-red-500 underline"
        >
          Pricing Update
        </Link>
        <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
        <span className="text-gray-600 ">
          {currentPricingList?.roomTypeId || "None"}
        </span>
      </div>
      <div className="bg-white shadow-lg rounded-lg xl:w-2/3 lg:w-2/3 w-full my-5">
        <form
          action=""
          className="p-5 "
          onSubmit={handleSubmit(handleUpdatePricing)}
        >
          <div className="flex gap-14 justify-start items-center pb-4">
            <label htmlFor="" className="w-32">
              Room Type<span className="w-32 text-red-500">*</span>
            </label>
            <div className="flex flex-col">
          
              <select
                {...register("roomTypeId", {
                  required: " Room Type  is required.",
                })}
                className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                defaultValue={currentPricingList?.roomTypeId}
              >
                <option value="">Room Type Name</option>

                {ROOM_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.roomTypeId && (
                <span className="text-red-500">
                  {errors.roomTypeId.message}
                </span>
              )}
            </div>
          </div>
          <div className="flex gap-14 justify-start items-center py-4">
            <label htmlFor="" className="w-32">
              Room Type Name
            </label>
            <div className="flex flex-col">
              <input
                type="text"
                placeholder="Please Enter Room Type Name"
                defaultValue={currentPricingList?.roomTypeName}
                className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                {...register("roomTypeName", {
                  required: " Room Type Name is required.",
                })}
              />

              {errors.roomTypeName && (
                <span className="text-red-500">
                  {errors.roomTypeName.message}
                </span>
              )}
            </div>
          </div>
          <div className="flex gap-14 justify-start items-center py-4">
            <label htmlFor="" className="w-32">
              Stay Type
            </label>
            <div className="flex flex-col">
              <select
                {...register("stayType", { required: "Type is required" })}
                className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                  defaultValue={currentPricingList?.stayType}
              >
                <option value="">Select Stay Type</option>
                <option value="SECTION">SECTION</option>
                <option value="NORMAL">NORMAL</option>
                <option value="LONG">LONG STAY</option>
              </select>
              {errors.stayType && (
                <span className="text-red-600 text-sm">
                  {errors.stayType.message}
                </span>
              )}
            </div>
          </div>
          <div className="flex gap-14 justify-start items-center py-4">
            <label htmlFor="" className="w-32">
              No. Of Guest
            </label>
            <div className="flex flex-col">
              <input
                type="number"
                placeholder="Please Enter amount"
                 defaultValue={currentPricingList?.noOfGuests}
                className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                {...register("noOfGuests", {
                  valueAsNumber: true,
                })}
              />
             
            </div>
          </div>
          <div className="flex gap-14 justify-start items-center py-4">
            <label htmlFor="" className="w-32">
              Price
            </label>
            <div className="flex flex-col">
              <input
                type="number"
                placeholder="Please Enter amount"
                className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                defaultValue={currentPricingList?.price}
                {...register("price", {
                  required: " Price is required.",
                  valueAsNumber: true,
                })}
              />
              {errors.price && (
                <span className="text-red-500">{errors.price.message}</span>
              )}
            </div>
          </div>
          <div className="flex gap-14 justify-start items-center py-4">
            <label htmlFor="" className="w-32">
              Hour
            </label>
            <div className="flex flex-col">
              <input
                type="number"
                placeholder="Please Enter hour"
                className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                {...register("hours")}
                 defaultValue={currentPricingList?.hours}
              />
            </div>
          </div>

          <div className="flex gap-40 justify-start items-center py-4">
            <div className="pr-6"></div>
            <div className="flex gap-4">
              <button
                type="button"
                className="bg-white  px-4 py-1 border text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] border-[#C39596]-500 rounded-lg cursor-pointer"
                   onClick={() =>navigate("/dashboard/pricing_list")}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-regal-pink items-center text-white border px-5 py-1 rounded-lg inline-flex cursor-pointer"
              >
                Update
                {isSubmitting && (
                         <FaSpinner className="animate-spin ml-2  size-4" />
                       )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PricingEdit;
