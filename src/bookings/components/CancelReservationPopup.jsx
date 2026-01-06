import { CgSpinner } from "react-icons/cg"
import { FaSpinner } from "react-icons/fa6"
import { RxCross2 } from "react-icons/rx"
import { TbCancel } from "react-icons/tb"


const CancelReservationPopup = ({ handleCancel,handleReservationCancel,isCancel}) => {
  return (
    //  <div className="fixed inset-0 bg-black/40 z-[1000] grid place-items-center p-4">
    //       <div className="bg-white  rounded-xl shadow-2xl max-w-md w-full p-6 animate-scaleIn">
    //         <div className="flex flex-col items-start ">
    //         <h3 className="text-xl font-bold mb-3">Cancel Form</h3>
    //         <p className="mb-5 text-gray-600 ">
    //           AreYouSureYouWantToCancel
    //         </p>
    //       </div>
    //         <div className="flex justify-end gap-3">
    //           <button
    //             type="button"
    //             onClick={handleCancel}
    //             className="px-4 py-2 inline-flex items-center border text-white bg-[var(--color-regal-pink)] focus:ring-red-700 focus:border-red-500 rounded-lg hover:bg-red-700"
    //           >
    //             Yes {isCancel && <CgSpinner className='ml-2 animate-spin' />}
    //           </button>
    //           <button
    //           type="button"
    //           onClick={handleReservationCancel}
    //             className="px-4 py-2 border text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] cursor-pointer rounded-lg hover:bg-[#C39596] hover:text-white"
    //             autoFocus
    //           >
    //            No
    //           </button>
    //         </div>
    //       </div>
    //     </div>
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
          {/* Modal Box */}
          <div className="bg-white w-[450px] rounded-xl shadow-2xl overflow-hidden animate-fadeIn">
            {" "}
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
              <h2 className="font-semibold text-xl text-gray-800 flex items-center gap-2">
                {/* <AiOutlineExclamationCircle className='text-red-500' /> */}
              Cancel Form
              </h2>
              <button
                onClick={handleReservationCancel}
                className="p-1 rounded-full hover:bg-gray-100 transition-colors"
              >
                <RxCross2 size={24} className="text-gray-600 hover:text-red-500" />
              </button>
            </div>
            {/* Body */}
            <div className="px-6 py-5 flex flex-col items-start">
              <div className="flex items-center gap-3 mb-3">
                <TbCancel  className="text-red-500 size-9" />
                <h3 className="text-xl font-bold text-gray-800">
                  Booking Cancel 
                </h3>
              </div>
              <p className="text-gray-600 text-sm">
                Are you sure you want to cancel this item? This action cannot be
                undone.
              </p>
            </div>
            {/* Footer */}
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-200">
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 inline-flex items-center border text-white bg-[var(--color-regal-pink)] focus:ring-red-700 focus:border-red-500 rounded-lg hover:bg-red-700 cursor-pointer"
              >
               Booking Cancel
               {isCancel && <FaSpinner className="animate-spin ml-2"/>}
              </button>
    
              <button
                type="button"
                onClick={handleReservationCancel}
                className="px-4 py-2 border text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] cursor-pointer rounded-lg hover:bg-[#C39596] hover:text-white"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
  )
}

export default CancelReservationPopup