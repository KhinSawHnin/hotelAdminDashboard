import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { BiX } from "react-icons/bi";
import { RxCross2 } from "react-icons/rx";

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
      <div className="fixed inset-0  flex items-center justify-center bg-black/50 z-50">
        {/* Modal Box */}
        <div className="bg-white w-[450px] rounded-xl shadow-2xl overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="flex justify-between items-center px-4 py-3 border-b">
            <h1 className="font-semibold text-xl">Change Room</h1>
            <button onClick={handleChangeRoomCancel} className="cursor-pointer">
              <RxCross2 size={24} className="hover:text-red-500"/>
            </button>
          </div>

          <form onSubmit={handleSubmit(handleChangeRoom)}>
            {/* Hours Selection */}
           
              <div className="flex justify-between items-center p-5">
                <label className="font-semibold">Current Room</label>
                <input
                  type="text"
                  disabled
                  defaultValue={roomName}
                  className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                />
              </div>
              {/* Room Selector */}
              <div className="flex justify-between items-center p-5">
                <label className="font-semibold">New Room </label>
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
              <div className="flex justify-between items-center p-5">
                <label className="font-semibold">
                  {currentReservation?.stayType === "LONG"
                    ? "Price Per Night"
                    : "Price"}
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
                className="px-4 py-2 border text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] cursor-pointer rounded-lg hover:bg-[#C39596] hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
               className="px-4 py-2 inline-flex items-center border text-white bg-[var(--color-regal-pink)] focus:ring-red-700 focus:border-red-500 rounded-lg hover:bg-red-700"
                >
                  Change Room
                </button>
              </div>
          
            {/* Buttons */}
          </form>
        </div>
      </div>
    </>
  );
};

export default ChangeRoomPopup;
