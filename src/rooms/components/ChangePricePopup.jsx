import React from 'react'
import { RxCross2 } from "react-icons/rx";
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { changeRoomPrice, fetchRoomById } from '../../stores/roomSlice';
import { useParams } from 'react-router-dom';
const ChangePricePopup = ({setOpen}) => {
    const [amount,setAmount]=useState(null);
    const {id}=useParams();
    const dispatch=useDispatch();
    const ChangePrice=async()=>{
        await dispatch(changeRoomPrice({id,price:amount})).unwrap();
        setOpen(false);
        await dispatch(fetchRoomById({id})).unwrap();
    }
  return (
    <div className="fixed inset-0  flex items-center justify-center bg-black/50 z-50">
      {/* Modal Box */}
      <div className="bg-white w-[400px]  rounded-lg shadow-lg overflow-hidden animate-fadeIn">
        
        {/* Header */}
        <div className="flex justify-between items-center px-4 py-3 border-b">
      <h1 className='font-semibold text-xl'>Change Room Price</h1>
      <button onClick={()=>setOpen(false)}><RxCross2 /></button>
        
    </div>
    <div className="flex justify-between items-center p-5">
        <h3 className="font-semibold">Room Price</h3>
        <input type="number"
        onChange={(e) => setAmount(e.target.value)}
        placeholder='Please Enter Amount'
         className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300" />
    </div>
    <div className="flex justify-center pb-5">
        <button type="button" onClick={ChangePrice} className="bg-regal-pink text-white px-5 py-1 rounded-lg">Save</button>
    </div>
    </div>
    </div>
  )
}

export default ChangePricePopup