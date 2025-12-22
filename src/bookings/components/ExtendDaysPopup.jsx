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
      <div className="fixed inset-0 font-serif flex items-center justify-center bg-black/50 z-50">
        {/* Modal Box */}
        <div className="bg-white w-[450px] rounded-xl shadow-2xl overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="flex justify-between items-center px-4 py-3 border-b">
            <h1 className="font-semibold text-xl">Extend Hours</h1>
            <button onClick={handleExtendDateCancel}>
              <RxCross2 size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit(handleExtendDays)}>
            {/* Hours Selection */}
            <div className="flex justify-between items-center p-5">
              <label className="font-semibold">Hours</label>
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

            {/* Buttons */}
            <div className="flex justify-end gap-4 px-5 py-5">
              <button
                type="button"
                onClick={handleExtendDateCancel}
                className="bg-white text-[#C39596] border px-5 py-2 rounded-lg font-semibold hover:bg-[#C39596] hover:text-white transition-all duration-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#C39596] text-white px-5 py-2 rounded-lg font-semibold shadow hover:shadow-lg transform hover:scale-105 transition-all duration-300"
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
