import React from "react";
import { useForm } from "react-hook-form";
import { RxCross2 } from "react-icons/rx";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { storeRefund } from "../../stores/financeSlice";
import { fetchExpense } from "../../stores/expenseSlice";
import { fetchReservationById } from "../../stores/reservationSlice";
const RefundPopup = ({ setOpen, deposit,depositId }) => {
    // console.log("deposit",deposit)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();
  const {id}=useParams();
  const dispatch=useDispatch();
  const onSubmit = async (data) => {
    try{
        await dispatch(storeRefund({id:depositId,data})).unwrap();
        setOpen(false);
        await dispatch(fetchReservationById(id)).unwrap();
    }catch(err){
        console.log(err)
    }

  };
  return (
    <div className="fixed inset-0  flex items-center justify-center bg-black/50 z-50">
      {/* Modal Box */}
      <div className="bg-white w-[450px]  rounded-lg shadow-lg overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="flex justify-between items-center px-4 py-3 border-b">
          <h1 className="font-semibold text-xl">Deposit Refund</h1>
          <button onClick={() => setOpen(false)}>
            <RxCross2 />
          </button>
        </div>
        <form action="" className="" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex justify-between items-center p-5">
            <label className="font-semibold">Refund Date</label>
            <div className="flex flex-col">
            <input
              type="date"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
              {...register("refundDate", { required: "Refund Date is required." })}
            />
            {errors.refundDate && (
              <span className="text-red-500">{errors.refundDate.message}</span>
            )}
            </div>
          </div>
           <div className="flex justify-between items-center px-5">
            <label className="font-semibold">Deposit Amount</label>
            <input
              type="text"
              disabled
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
              defaultValue={deposit? deposit : 0}
            />
            
          </div>
          <div className="flex justify-between items-center p-5">
            <label className="font-semibold">Refund Amount</label>
            <div className="flex flex-col">
            <input
              type="number"
              
              placeholder="Please Enter Refund Amount"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
              {...register("amount", { required: "Refund Amount is required.",
                validate: (value) =>{
                   if (!deposit && deposit !== 0) return "Deposit amount not found.";
                    return Number(value) <= deposit || `Amount cannot exceed ${deposit}`;
              }})}
            />
            {errors.amount && (
              <span className="text-red-500">{errors.amount.message}</span>
            )}
            </div>
          </div>
          <div className="flex justify-between items-center px-5">
            <label className="font-semibold">Notes</label>
            <textarea
              type="text"
              placeholder="Please Enter notes"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
              {...register("notes")}
            />
           
          </div>
          <div className="flex  mx-auto py-5">
            <div className="w-48"></div>
            <div className="flex justify-start gap-4">
              <button type="button"
                onClick={() => setOpen(false)}
              className="bg-white text-regal-pink border  px-5 py-1 rounded-lg">Cancel</button>
            <button
              type="submit"
              className="bg-regal-pink text-white px-5 py-1 rounded-lg"
            >
              Save
            </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RefundPopup;
