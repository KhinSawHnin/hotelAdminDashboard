import React from "react";
import { useForm } from "react-hook-form";
import { RxCross2 } from "react-icons/rx";

const ExtendDaysPopup = ({ handleExtendDays, handleExtendDateCancel }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
        days: 1,
    },
  });
  return (
    <>
      <div className="fixed inset-0  flex items-center justify-center bg-black/50 z-50">
        {/* Modal Box */}
        <div className="bg-white w-[450px] rounded-xl shadow-2xl overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="flex justify-between items-center px-4 py-3 border-b">
            <h1 className="font-semibold text-xl">Extend Days</h1>
            <button onClick={handleExtendDateCancel} className="cursor-pointer">
              <RxCross2 size={24} className="hover:text-red-500"/>
            </button>
          </div>

          <form onSubmit={handleSubmit(handleExtendDays)}>
            {/* Hours Selection */}
            <div className="flex justify-between items-center p-5">
              <label className="font-semibold">Days</label>
              <div className="flex flex-col w-[200px]">
                <select
                  className="border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-[#C39596]"
                  {...register("days", { required: true, valueAsNumber: true })}
                >
                  {[...Array(31)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} {i + 1 === 1 ? "day" : "days"}
                    </option>
                  ))}
                </select>
                {errors.days && (
                  <span className="text-red-500 mt-1">
                    {errors.days.message}
                  </span>
                )}
              </div>

              
            </div>

             {/* Price Input */}
            <div className="flex justify-between items-center p-5">
              <label className="font-semibold">Price (MMK)</label>
              <div className="flex flex-col w-[200px]">
                <input
                  type="number"
                  placeholder="Enter price"
                  className="border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-[#C39596]"
                  {...register("price", { required: "Price is required", valueAsNumber: true })}
                />
                {/* {errors.price && (
                  <span className="text-red-500 mt-1">
                    {errors.price.message}
                  </span>
                )} */}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-4 px-5 py-5">
              <button
                type="button"
                onClick={handleExtendDateCancel}
            className="px-4 py-2 border text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] cursor-pointer rounded-lg hover:bg-[#C39596] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
               className="px-4 py-2 inline-flex items-center border text-white bg-[var(--color-regal-pink)] focus:ring-red-700 focus:border-red-500 rounded-lg hover:bg-red-700"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default ExtendDaysPopup;
