import React from 'react'
import { RxCross2 } from "react-icons/rx";
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { fetchPaymentListById,  storePaymentRefund } from '../../stores/financeSlice';

const PaymentRefundPopup = ({ payment, onClose ,id}) => {
  const {
      register,
      handleSubmit,
      formState: { errors, isSubmitting },
    } = useForm();
  const { id:reservationId } = useParams();
    const dispatch=useDispatch();
    const onSubmit = async (data) => {
  const payload = {
    ...data,
    amount: parseInt(data.amount), 
  };

      // console.log("data",data)
      try{
          await dispatch(storePaymentRefund({id,data:payload})).unwrap();
        onClose();
          // await dispatch(fetchReservationById({id:reservationId})).unwrap();
         await  dispatch(fetchPaymentListById({reservationId }));
      }catch(err){
          console.log(err)
      }
  
    };

    // console.log("payment",payment)
  return (
      <div className="fixed inset-0  flex items-center justify-center bg-black/50 z-50">
          {/* Modal Box */}
          <div className="bg-white w-[450px]  rounded-lg shadow-lg overflow-hidden animate-fadeIn">
            {/* Header */}
            <div className="flex justify-between items-center px-4 py-3 border-b">
              <h1 className="font-semibold text-xl">Payment Refund</h1>
              <button onClick={onClose}>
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
                <label className="font-semibold">Payment</label>
                <input
                  type="text"
                  disabled
                  className="w-[200px] bg-gray-200 lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                  defaultValue={payment? payment : 0}
                />
                
              </div>
              <div className="flex justify-between items-center p-5">
                <label className="font-semibold">Refund Amount</label>
                <div className="flex flex-col">
                <input
                  type="number"
                  min={0}
                  placeholder="Please Enter Refund Amount"
                  className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                  {...register("amount", { required: "Refund Amount is required.",
                     valueAsNumber: true,
                    validate: (value) =>{
                       if (!payment && payment !== 0) return "payment amount not found.";
                        return Number(value) <= payment || `Amount cannot exceed ${payment}`;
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
                <button  type="button" onClick={onClose}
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
  )
}

export default PaymentRefundPopup