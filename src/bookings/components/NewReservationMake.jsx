import { Controller, useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaRegCalendarAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const NewReservationMake = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Submitted:", data);
  };

  return (
    <div className="p-4 sm:p-4 md:p-6 lg:p-3 mt-3 w-full flex flex-col md:mt-3 xl:mt-0 xl:pt-0 xl:p-0">
      {/* <h1 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-bold text-[#C51114] font-serif  ">
        Make A New Reservation
      </h1> */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 md:p-10 w-full grid grid-cols-1 md:grid-cols-2 h-full gap-8"
      >
        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-6 font-serif">
          {/* Name */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <label className="w-40 text-gray-700">Name</label>
            <input
              type="text"
              {...register("name", { required: "Name is required" })}
              placeholder="Please Enter a Name"
              className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
            />
          </div>

          {/* National ID */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <label className="w-40 text-gray-700">National ID</label>
            <input
              type="text"
              {...register("nationalId")}
              placeholder="Please Enter a national ID"
              className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
            />
          </div>

          {/* No. of Stay */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <label className="w-40 text-gray-700">No. of Stay</label>
            <input
              type="number"
              {...register("stay")}
              placeholder="Please Enter days"
              className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
            />
          </div>

          {/* No. of Guests */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <label className="w-40 text-gray-700">No. of Guests</label>
            <input
              type="number"
              {...register("guests")}
              placeholder="Please Enter a Number"
              className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
            />
          </div>

          {/* Payment Condition */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <label className="w-40 text-gray-700">Payment Condition</label>
            <select
              {...register("paymentCondition")}
              className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
            >
              <option value="">Select Condition</option>
              <option value="full">Full</option>
              <option value="partial">Partial</option>
            </select>
          </div>

          {/* Check-in / Check-out Dates */}
          <div className="flex gap-6">
            {/* Check-in */}
            <div className="flex flex-col">
              <label className="text-gray-700">Check in Date</label>
              <div className="relative">
                <Controller
                  name="checkIn"
                  control={control}
                  render={({ field }) => (
                    <DatePicker
                      placeholderText="Select Date"
                      selected={field.value}
                      onChange={(date) => field.onChange(date)}
                      className="w-[175px] border border-gray-300 rounded-lg p-2 shadow-md  focus:ring-2 focus:ring-red-300"
                    />
                  )}
                />
                <FaRegCalendarAlt className="absolute right-3 top-3 text-gray-500" />
              </div>
            </div>

            {/* Check-out */}
            <div className="flex flex-col">
              <label className="text-gray-700">Check out Date</label>
              <div className="relative">
                <Controller
                  name="checkOut"
                  control={control}
                  render={({ field }) => (
                    <DatePicker
                      placeholderText="Select Date"
                      selected={field.value}
                      onChange={(date) => field.onChange(date)}
                      className="w-[175px] border border-gray-300 rounded-lg p-2 shadow-md focus:ring-2 focus:ring-red-300"
                    />
                  )}
                />
                <FaRegCalendarAlt className="absolute right-3 top-3 text-gray-500" />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex flex-col gap-6 font-serif">
          {/* Available Rooms */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <label className="w-40 text-gray-700">Available Rooms</label>
            <select
              {...register("room")}
              className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
            >
              <option value="">Select Room</option>
              <option value="101">Room 101</option>
              <option value="102">Room 102</option>
            </select>
          </div>

          {/* Payment Method */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <label className="w-40 text-gray-700">Payment Method</label>
            <select
              {...register("paymentMethod")}
              className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
            >
              <option value="">Select Payment</option>
              <option value="cash">Cash</option>
              <option value="card">Card</option>
            </select>
          </div>

          {/* FOC Status */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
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
          </div>

          {/* Select FOC */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <label className="w-40 text-gray-700">Select FOC</label>
            <select
              {...register("focType")}
              className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
            >
              <option value="">Select FOC</option>
              <option value="vip">VIP</option>
              <option value="corporate">Corporate</option>
            </select>
          </div>

          {/* Net Total (disabled) */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <label className="w-40 text-gray-700">Net Total</label>
            <input
              type="text"
              value="Auto calculation"
              readOnly
              className="w-[202px] h-11  bg-gray-400 text-white rounded-lg p-2 shadow-sm cursor-not-allowed"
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
          <div className="w-[202px] mt-6 ml-44">
            <button
              type="submit"
              className="w-full border rounded-md px-3 py-3 text-white bg-[#C39596] focus:ring-2 focus:ring-red-700 font-serif"
            >
              Confirm
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default NewReservationMake;
