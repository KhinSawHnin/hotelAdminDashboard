import React from "react";
import { useForm } from "react-hook-form";
import { BiX } from "react-icons/bi";

const CreateAddVoucherPopup = ({
  handleAddVoucherCancel,
  handelAddVoucher,
  

}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      price: 0,
    },
  });

  const VOUCHER_TYPES = [
    "SECTION",
    "DAILY",
    "CASH_DOWN",
    "EXTEND",
    "FOOD_BEVERAGE",
    "SERVICE",
  ];

  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-2xl shadow-2xl p-6 w-[90%] sm:w-[400px] animate-fadeIn relative">
          {/* Close Button */}
          <button
            onClick={handleAddVoucherCancel}
            className="absolute top-3 right-3 text-gray-500 hover:text-red-500 transition cursor-pointer"
          >
            <BiX className="size-6" />
          </button>

          <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center ">
            Create Add Voucher
          </h2>

          <form onSubmit={handleSubmit(handelAddVoucher)}>
            {/* Voucher Type */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Type</label>
                <select
                  {...register("type")}
                  className="w-[225px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                >
                  {VOUCHER_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type.replace("_", " ")}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 ">
                <label className="w-40 text-gray-700">Price</label>
                <input
                  type="number"
                  {...register("price", { valueAsNumber: true })}
                  className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                  defaultValue={0}
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <label className="w-40 text-gray-700">Notes</label>
                <textarea
                  {...register("notes")}
                  rows={3}
                  className="w-full sm:w-[225px] rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                  placeholder="Add notes..."
                />
              </div>
              {/* Confirm Button */}
              <div className="flex justify-end gap-4 px-5 py-5">
                <button
                  type="button"
                    onClick={handleAddVoucherCancel}
                  className="bg-white text-[#C39596] border px-5 py-2 rounded-lg font-semibold hover:bg-[#C39596] hover:text-white transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#C39596] text-white px-5 py-2 rounded-lg font-semibold shadow hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  Add Voucher
                </button>
              </div>
            </div>
            {/* Buttons */}
          </form>
        </div>
      </div>
    </>
  );
};

export default CreateAddVoucherPopup;
