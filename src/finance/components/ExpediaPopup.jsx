import React from 'react'
import { useForm } from 'react-hook-form'
import { RxCross2 } from 'react-icons/rx'
import { useDispatch } from 'react-redux';
import { fetchPaymentDetail, updateExpedia } from '../../stores/paymentSlice';
import { useParams } from 'react-router-dom';
const ExpediaPopup = ({ handleExpediaCancel, amount, notes }) => {
  const { register,handleSubmit} = useForm();
  const dispatch = useDispatch();
  const { id } = useParams();
  const onSubmit = async(data) => {
    try {
      await dispatch(updateExpedia({ id, expedia: data })).unwrap()
      await dispatch(fetchPaymentDetail({ id })).unwrap();
      handleExpediaCancel()
    } catch (err) {
      handleExpediaCancel()
      return err
    }
  }
  return (
    <div className="fixed inset-0  flex items-center justify-center bg-black/50 z-50">
          {/* Modal Box */}
          <div className="bg-white w-[450px]  rounded-lg shadow-lg overflow-hidden animate-fadeIn">
            {/* Header */}
            <div className="flex justify-between items-center px-4 py-3 border-b">
              <h1 className="font-semibold text-xl">Expedia Edit</h1>
              <button onClick={handleExpediaCancel}>
                <RxCross2 />
              </button>
        </div>
        <form action="" className="" onSubmit={handleSubmit(onSubmit)}>
        <div className="flex justify-between items-center p-5">
            <label htmlFor="" className="font-semibold">Expedia Amount</label>
            <input
              type="number"
              min={0}
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            defaultValue={amount}
              {...register("amount", )}
            />
          </div>
           <div className="flex justify-between items-center p-5">
            <label htmlFor="" className="font-semibold">Notes</label>
            <input
              type="textarea"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            defaultValue={notes}
              {...register("notes", )}
            />
          </div>
          <div className="flex  mx-auto py-5">
            <div className="w-48"></div>
            <div className="flex justify-start gap-4">
              <button type="button"
                onClick={handleExpediaCancel}
              className="bg-white text-regal-pink border  px-5 py-1 rounded-lg">Cancel</button>
            <button
              type="submit"
              className="bg-regal-pink text-white px-5 py-1 rounded-lg"
            >
              Update
            </button>
            </div>
          </div>
          </form>
         
          </div>
      
      </div>
      
  )
}

export default ExpediaPopup