import React from 'react'
import { RxCross2 } from "react-icons/rx";
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { changeRoomPrice, fetchRoomById } from '../../stores/roomSlice';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
const ChangePricePopup = ({setOpen}) => {
  const {register,handleSubmit,formState:{errors}}=useForm();

    const {id}=useParams();
    const dispatch=useDispatch();
    const ChangePrice=async(data)=>{
        await dispatch(changeRoomPrice({id,price:data.price})).unwrap();
        setOpen(false);
        await dispatch(fetchRoomById({id})).unwrap();
    }
  return (
    <div className="fixed inset-0  flex items-center justify-center bg-black/50 z-50">
      {/* Modal Box */}
      <form onSubmit={handleSubmit(ChangePrice)} className="bg-white w-[420px]  rounded-lg shadow-lg overflow-hidden animate-fadeIn">
        
        {/* Header */}
        <div className="flex justify-between items-center px-4 py-3 border-b">
      <h1 className='font-semibold text-xl'>Change Room Price</h1>
      <button onClick={()=>setOpen(false)}><RxCross2 /></button>
        
    </div>
    <p className="text-sm text-center pt-3 text-red-500 ">*Changing the price will affect all rooms of the same room type.*</p>
    <div className="flex justify-between items-center p-5">
        <h3 className="font-semibold">Room Price</h3>
        <div className="flex flex-col">
        <input type="text"
        inputMode='numeric'
        
        minLength={0}
         onInput={(e) => {
            e.target.value = e.target.value.replace(/\D/g, '');
          }}
        {...register("price",{required:"Price is required."})}
       
        placeholder='Please Enter Amount'
         className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300" />
          {errors.price && (
                <span className="text-red-500">{errors.price.message}</span>
              )}
         </div>
    </div>
    <div className="flex justify-center pb-5">
        <button type="submit"  className="bg-regal-pink text-white px-5 py-1 rounded-lg">Save</button>
    </div>
    </form>
    </div>
  )
}

export default ChangePricePopup