import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { FaSpinner } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";

const EditVoucherPopup = ({
  handleUpdateVoucherCancel,
  handleUpdateVoucher,
  voucher,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { leftPrice: 0,discount:0, notes: "", },
  });

  const VOUCHER_TYPES = ["ROOM_RENT", "SERVICE_CHARGES", "FOOD_CHARGES"];
  useEffect(() => {
    if (voucher) {
      reset({
        leftPrice: voucher.leftPrice || 0,
        notes: voucher.notes || "",
        discount:voucher.discount || 0,
        type: voucher.type,
      });
    }
  }, [voucher, reset]);

  
  //   console.log("Current Form Values type:", voucher.type);

  return (
    <>
      <div className="fixed inset-0  flex items-center justify-center bg-black/10 z-50">
        {/* Modal Box */}
        <div className="bg-white w-[450px] rounded-xl shadow-2xl overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="flex justify-between items-center px-4 py-3 border-b">
            <h1 className="font-semibold text-xl"> Update Voucher</h1>
            <button
              onClick={handleUpdateVoucherCancel}
              className="cursor-pointer"
            >
              <RxCross2 size={24} className="hover:text-red-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit(handleUpdateVoucher)}>
            {/* Voucher Type */}

            <div className="flex justify-between items-center p-5">
              <label className="font-semibold">Type</label>
              <div className="flex flex-col w-[200px]">
                <select
                  {...register("type")}
                  className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                >
                  {VOUCHER_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type.replace("_", " ")}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-between items-center p-5">
              <label className="font-semibold">Left Price</label>
              <input
                type="number"
                min={0}
                step={1000}
                {...register("leftPrice", { valueAsNumber: true })}
                onKeyDown={(e) => {
                  if (e.key === "-" || e.key === "e") {
                    e.preventDefault();
                  }
                }}
                className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
              />
            </div>
               <div className="flex justify-between items-center p-5">
              <label className="font-semibold">Discount</label>
              <input
                type="number"
                min={0}
                step={1000}
                {...register("discount", { valueAsNumber: true })}
                onKeyDown={(e) => {
                  if (e.key === "-" || e.key === "e") {
                    e.preventDefault();
                  }
                }}
                className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
              />
            </div>

            <div className="flex justify-between items-center p-5">
              <label className="font-semibold">Notes</label>
              <textarea
                {...register("notes")}
                rows={3}
                className="w-[202px] rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                placeholder="Add notes..."
              />
            </div>
            {/* Confirm Button */}
            <div className="flex justify-end gap-4 px-5 py-5">
              <button
                type="button"
                onClick={handleUpdateVoucherCancel}
                className="px-4 py-2 border text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] cursor-pointer rounded-lg hover:bg-[#C39596] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 inline-flex items-center border text-white bg-[var(--color-regal-pink)] focus:ring-red-700 focus:border-red-500 rounded-lg hover:bg-red-700 cursor-pointer"
              >
                Update Voucher{" "}
                {isSubmitting && (
                  <FaSpinner className="animate-spin ml-2  size-5" />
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

export default EditVoucherPopup;
