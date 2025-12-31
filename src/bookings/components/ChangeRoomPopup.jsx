import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { BiX } from "react-icons/bi";

const ChangeRoomPopup = ({
  handleChangeRoomCancel,
  activeRoomList,
  handleChangeRoom,
  selectedRoom,
  currentReservation,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();



const roomName = currentReservation?.roomDetails
  ? `${currentReservation.roomDetails.no} (${currentReservation.roomDetails.floor}) - ${currentReservation.roomDetails.basePrice} MMK`
  : "Loading...";

   
 
  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-2xl shadow-2xl p-6 w-[90%] sm:w-[400px] animate-fadeIn relative">
          {/* Close Button */}
          <button
            onClick={handleChangeRoomCancel}
            className="absolute top-3 right-3 text-gray-500 hover:text-red-500 transition cursor-pointer"
          >
            <BiX className="size-6" />
          </button>

          <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center ">
            Change Room
          </h2>

          <form onSubmit={handleSubmit(handleChangeRoom)}>
            {/* Hours Selection */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Current Room</label>
                <input
                  type="text"
                  disabled
                  defaultValue={roomName}
                  className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                />
              </div>
              {/* Room Selector */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">New Room </label>
                <select
                  {...register("roomId", { valueAsNumber: true })}
                  className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                >
                  {/* <option value="">Select Room</option> */}
                  {Array.isArray(activeRoomList) &&
                    activeRoomList.map((roomName) => (
                      <option key={roomName.no} value={Number(roomName.no)}>
                        {roomName.name}
                      </option>
                    ))}
                </select>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-4">
                 <label className="w-40 text-gray-700">
                  {currentReservation?.stayType === "LONG" ? "Price Per Night" : "Price"}
                </label>
                <input
                  type="number"
                  {...register("extraPrice", { valueAsNumber: true })}
                  className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                  defaultValue={0}
                />
              </div>
              {/* Confirm Button */}
              <div className="flex justify-end gap-4 px-5 py-5">
                <button
                  type="button"
                  onClick={handleChangeRoomCancel}
                  className="bg-white text-[#C39596] border px-5 py-2 rounded-lg font-semibold hover:bg-[#C39596] hover:text-white transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#C39596] text-white px-5 py-2 rounded-lg font-semibold shadow hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  Change Room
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

export default ChangeRoomPopup;
