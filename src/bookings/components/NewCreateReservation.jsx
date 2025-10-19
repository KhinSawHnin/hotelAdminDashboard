import { Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaRegCalendarAlt, FaSpinner } from "react-icons/fa";
import { useCreateReservation } from "../../bookings/hooks/useCreateReservation";

const NewCreateReservation = () => {
  const {
    register,
    handleNewReservation,
    isSubmitting,
    errors,
    handleSubmit,
    roomListName,
    control,
    message,
    showCreateGuestBtn,
    handleCreateGuest,
    navigate,
  } = useCreateReservation();

  // console.log(" roomListName", roomListName)

  return (
    <div className="mx-2 lg:py-0 mt-2  w-full xl:p-4">
      <div className="p-4 sm:p-4 md:p-6 lg:p-3 mt-3 w-full flex flex-col md:mt-3 xl:mt-0 xl:pt-0 xl:p-0">
        <form
          onSubmit={handleSubmit(handleNewReservation)}
          className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 md:p-10 w-full grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-6 pl-10"
        >
          {/* Popup Message */}
          {message && showCreateGuestBtn && (
            <div className="col-span-2 mt-2 p-3 bg-red-100 text-red-700 border border-red-300 rounded">
              <span className="flex items-center gap-2">
                {message}
                <button
                  type="button"
                  onClick={handleCreateGuest}
                  className="  text-center  rounded cursor-pointer underline"
                >
                  Create New Guest
                </button>
              </span>
            </div>
          )}

          {/* Create Guest Button */}

          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-6 font-serif">
            {/* Name */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label className="w-40 text-gray-700">Guest Name</label>
              <input
                type="text"
                {...register("guestName", { required: "Name is required" })}
                placeholder="Please Enter a Name"
                className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
              />
            </div>

            {/* NRC */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label className="w-40 text-gray-700">NRC</label>
              <input
                type="text"
                {...register("guestNrc")}
                placeholder="Please Enter a national ID"
                className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
              />
            </div>

            {/* No. of Guest */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label className="w-40 text-gray-700">No. of Guests</label>
              <input
                type="number"
                {...register("noOfGuests", { valueAsNumber: true })}
                placeholder="Please Guest Number"
                className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
              />
            </div>

            {/* stayType */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label className="w-40 text-gray-700">Stay Type</label>
              <select
                {...register("stayType")}
                className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
              >
                <option value="">Select Stay Type</option>
                <option value="NORMAL">NORMAL</option>
                <option value="LONG">LONG STAY</option>
              </select>
            </div>

            {/* Check-in / Check-out Dates */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label className="w-40 text-gray-700">Check in Date</label>
              <div className="relative">
                <Controller
                  name="checkInTime"
                  control={control}
                  render={({ field }) => (
                    <DatePicker
                      placeholderText="Select Date"
                      selected={field.value}
                      onChange={(date) => field.onChange(date)}
                      className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                    />
                  )}
                />
                <FaRegCalendarAlt className="absolute right-3 top-3 text-gray-500" />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-6 font-serif">
            {/* Available Rooms */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label className="w-40 text-gray-700">Available Rooms</label>
              <select
                {...register("roomId", { valueAsNumber: true })}
                className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300 overflow-y-auto "
              >
                <option value="">Select Room</option>

                {Array.isArray(roomListName) &&
                  roomListName.map((roomName) => (
                    <option key={roomName.no} value={roomName.no}>
                      {roomName.name}
                    </option>
                  ))}
              </select>
            </div>

            {/* Payment Method */}
            {/* <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <label className="w-40 text-gray-700">Payment Method</label>
            <select
              {...register("paymentMethod")}
              className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
            >
              <option value="">Select Payment</option>
              <option value="cash">Cash</option>
              <option value="card">Card</option>
            </select>
          </div> */}

            {/* FOC Status */}
            {/* <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <label className="w-40 text-gray-700">FOC Status</label>
            <div className="flex gap-6">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="yes"
                  {...register("focStatus")}
                  className="accent-blue-600"
                />
                Yes
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="no"
                  {...register("focStatus")}
                  className="accent-blue-600"
                />
                No
              </label>
            </div>
          </div> */}

            {/* Select FOC */}
            {/* <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <label className="w-40 text-gray-700">Select FOC</label>
            <select
              {...register("focType")}
              className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
            >
              <option value="">Select FOC</option>
              <option value="vip">VIP</option>
              <option value="corporate">Corporate</option>
            </select>
          </div> */}

            {/* Net Total (disabled) */}
            {/* <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <label className="w-40 text-gray-700">Net Total</label>
            <input
              type="text"
              value="Auto calculation"
              readOnly
              className="w-[202px] h-11  bg-gray-400 text-white rounded-lg p-2 shadow-sm cursor-not-allowed"
            />
          </div> */}
            {/* Amount*/}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label className="w-40 text-gray-700">Per Night Amount</label>
              <input
                type="number"
                {...register("pricePerNight", { valueAsNumber: true })}
                placeholder="Please Enter a Name"
                className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
              />
            </div>

            {/* Amount*/}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label className="w-40 text-gray-700">Deposit Amount</label>
              <input
                type="number"
                {...register("depositAmount", { valueAsNumber: true })}
                placeholder="Please Enter a Name"
                className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
              />
            </div>

            {/* Staff Name */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label className="w-40 text-gray-700">Staff Name</label>
              <input
                type="text"
                {...register("staffName")}
                placeholder="Please Enter a Name"
                className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
              />
            </div>

            {/* Confirm Button */}

            <div className="flex justify-center  gap-4  font-serif ml-12">
              <button
                type="button"
                className="w-[100px] border rounded-md px-6 py-2 text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] cursor-pointer"
                onClick={() => navigate("/dashboard/reservation")}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-[100px] border  inline-flex justify-center items-center text-center rounded-md px-3 py-2 text-white bg-[#C39596] focus:ring-red-700 focus:border-red-500"
              >
                Confirm{" "}
                {isSubmitting && (
                  <FaSpinner className="animate-spin ml-2  size-6" />
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewCreateReservation;
