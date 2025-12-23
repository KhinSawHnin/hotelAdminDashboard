import { CgSpinner } from "react-icons/cg"


const CancelReservationPopup = ({ handleCancel,handleReservationCancel,isCancel}) => {
  return (
     <div className="fixed inset-0 bg-black/40 z-[1000] grid place-items-center p-4">
          <div className="bg-white  rounded-xl shadow-2xl max-w-md w-full p-6 animate-scaleIn">
            <div className="flex flex-col items-start ">
            <h3 className="text-xl font-bold mb-3">Cancel Confirmation</h3>
            <p className="mb-5 text-gray-600 ">
              AreYouSureYouWantToCancel
            </p>
          </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 inline-flex items-center border text-white bg-[var(--color-regal-pink)] focus:ring-red-700 focus:border-red-500 rounded-lg hover:bg-red-700"
              >
                Yes {isCancel && <CgSpinner className='ml-2 animate-spin' />}
              </button>
              <button
              type="button"
              onClick={handleReservationCancel}
                className="px-4 py-2 border text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] cursor-pointer rounded-lg hover:bg-[#C39596] hover:text-white"
                autoFocus
              >
               No
              </button>
            </div>
          </div>
        </div>
  )
}

export default CancelReservationPopup