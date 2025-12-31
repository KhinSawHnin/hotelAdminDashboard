import React from "react";
import { RxCross2 } from "react-icons/rx";

const CheckoutPopup = ({ handleCheckout, isSending, handleCheckoutCancel }) => {
  return (
    <div className="fixed inset-0  flex items-center justify-center bg-black/50 z-50">
     <div className="bg-white w-[450px] rounded-xl shadow-2xl overflow-hidden animate-fadeIn p-4">
        <div className="flex justify-between items-center  border-b">
          <h3 className="text-xl font-bold mb-3">Checkout Confirmation</h3>
          <button onClick={handleCheckoutCancel} className="cursor-pointer">
            <RxCross2 size={24} className="hover:text-red-500" />
          </button>
        </div>
        <p className="my-5 text-gray-600 ">AreYouSureYouWantToCheckout</p>

        <div className="flex justify-end gap-3">
          
          <button
            type="button"
            onClick={handleCheckoutCancel}
            className="px-4 py-2 border text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] cursor-pointer rounded-lg hover:bg-[#C39596] hover:text-white"
            autoFocus
          >
            No
          </button>
          <button
            type="button"
            onClick={handleCheckout}
            className="px-4 py-2 inline-flex items-center border text-white bg-[var(--color-regal-pink)] focus:ring-red-700 focus:border-red-500 rounded-lg hover:bg-red-700"
          >
            Yes {isSending && <CgSpinner className="ml-2 animate-spin" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPopup;

