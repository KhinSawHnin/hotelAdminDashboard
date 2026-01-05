import React from "react";
import { useForm } from "react-hook-form";
import { FaSpinner } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";

const UpdateLongStayPricePopup = ({
  handleLongStayPrice,
  currentReservation,
  handleLongStayCancel,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors,isSubmitting },
  } = useForm();

//   console.log("currentReservation",currentReservation)
  return (
    <>
      <div className="fixed inset-0  flex items-center justify-center bg-black/20 z-50">
        {/* Modal Box */}
        <div className="bg-white w-[450px] rounded-xl shadow-2xl overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="flex justify-between items-center px-4 py-3 border-b">
            <h1 className="font-semibold text-xl">Price Change</h1>
            <button onClick={handleLongStayCancel} className="cursor-pointer">
              <RxCross2 size={24} className="hover:text-red-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit(handleLongStayPrice)}>
            {/* Hours Selection */}

            <div className="flex justify-between items-center p-5">
              <label className="font-semibold">Current Price</label>
              <div className="relative">
                <input
                type="text"
                disabled
                 defaultValue={currentReservation?.price} 
                className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
           MMK
          </span></div>
            </div>
        
            <div className="flex justify-between items-center p-5">
              <label className="font-semibold">New Price</label>
              <input
                type="number"
                {...register("price", { valueAsNumber: true })}
                className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                defaultValue={0}
              />
            </div>
            {/* Confirm Button */}
            <div className="flex justify-end gap-4 px-5 py-5">
              <button
                type="button"
                onClick={handleLongStayCancel}
                className="px-4 py-2 border text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] cursor-pointer rounded-lg hover:bg-[#C39596] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 inline-flex items-center border text-white bg-[var(--color-regal-pink)] focus:ring-red-700 focus:border-red-500 rounded-lg hover:bg-red-700"
              >
                Change Price
                 {isSubmitting && (
                                <FaSpinner className="animate-spin ml-2 size-6" />
                              )}
              </button>
            </div>

            {/* Buttons */}
          </form>
        </div>
      </div>
    </>
  );
};

export default UpdateLongStayPricePopup;
