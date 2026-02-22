import { useEditReservation } from "../hooks/useEditReservation";
import { Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaRegCalendarAlt, FaSpinner } from "react-icons/fa";
import { Link } from "react-router-dom";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import { IoIosRemoveCircleOutline, IoMdPersonAdd } from "react-icons/io";
import { getDateTime } from "../../utils/date";


const ReservationEdit = () => {
  const {
    register,
    handleSubmit,
    isSubmitting,
    handleUpdateReservation,
    errors,
    currentReservation,
    control,
    navigate,
    fields,
    append,
    remove,
    watch,
    activeRoomList,
    price,
    // discount,
     deposit,
     extraPrice
  } = useEditReservation();
  // console.log("current reservation",currentReservation)
const stayTypeTextColor = {
  NORMAL: "text-[#cc66ff]", // Purple
  LONG: "text-red-600",     // Red
  SECTION: "text-[#ffb31a]",// Orange
};
  
  const roomName = currentReservation?.roomDetails
    ? `${currentReservation.roomDetails.no} (${currentReservation.roomDetails.floor}) - ${currentReservation.roomDetails.basePrice} MMK`
    : "Loading...";

    //  console.log("current reservation",roomName)

  const stayType = currentReservation?.stayType;

  return (
    <div className="p-4 sm:p-4 md:p-6 lg:p-6 xl:p-6 mt-6 w-full flex flex-col md:mt-3  ">
      <div className="flex items-center gap-2 text-2xl font-medium  mb-3 ">
        <Link
          to="/dashboard/reservation"
          className="text-2xl font-medium  hover:text-red-500 "
        >
          Reservation Update
        </Link>
        <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
        <span className="text-gray-500 ">
          {currentReservation?.guestDetails?.name || "None"}
        </span>
         <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
    <span className={`${stayTypeTextColor[currentReservation?.stayType] || "text-gray-500"} text-lg`}>
  {currentReservation?.stayType || "None"}
</span>

      </div>

      <div className="p-4 sm:p-4 md:p-6 lg:p-3 mt-3 w-full flex flex-col md:mt-3 xl:mt-0 xl:pt-0 xl:p-0">
        <form
          onSubmit={handleSubmit(handleUpdateReservation)}
          className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 md:p-10 w-full grid grid-cols-1 gap-6 pl-10"
        >
          {/* LEFT + RIGHT COLUMNS  */}
          <div className="col-span-2 pb-4 grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* LEFT COLUMN */}
            <div className="flex flex-col gap-6 ">
              {/* Name */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Guest Name</label>
                <div className="flex flex-col">
                  <input
                    type="text"
                    {...register("guestName", {
                      required: "Name is required",
                    })}
                    disabled
                    defaultValue={currentReservation?.guestDetails?.name}
                    placeholder="Please Enter a Name"
                    className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                  />
                  {errors.guestName && (
                    <span className="text-red-600 text-sm">
                      {errors.guestName.message}
                    </span>
                  )}
                </div>
              </div>

              {/* NRC */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">NRC Or Passport</label>
                <div className="flex flex-col">
                  <input
                    type="text"
                    {...register("guestNrc", { required: "NRC is required" })}
                    disabled
                    defaultValue={currentReservation.guestDetails?.nrc}
                    placeholder="Please Enter a NRC"
                    className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                  />
                  {errors.guestNrc && (
                    <span className="text-red-600 text-sm">
                      {errors.guestNrc.message}
                    </span>
                  )}
                </div>
              </div>

              {/* phone */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Phone</label>
                <div className="flex flex-col">
                  <input
                    type="text"
                    {...register("phone", {
                      required: "Phone No is required",
                    })}
                    defaultValue={
                      currentReservation?.guestDetails?.phone || "09-XXXXXXXXX"
                    }
                    placeholder="Please Enter a Phone"
                    className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                  />

                  {errors.phone && (
                    <span className="text-red-600 text-sm">
                      {errors.phone.message}
                    </span>
                  )}
                </div>
              </div>

            

              {/* No. of Guest */}

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">No of Guests</label>
                <div className="flex flex-col">
                  <select
                    {...register("noOfGuests", {
                      required: "Guest is required",
                      valueAsNumber: true,
                    })}
                    // defaultValue={currentReservation?.noOfGuests}
                    className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                  >
                    <option value="">No of Guests</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                  </select>
                  {errors.noOfGuests && (
                    <span className="text-red-600 text-sm">
                      {errors.noOfGuests.message}
                    </span>
                  )}
                </div>
              </div>

              {/* Check-in Dates */}

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Check in Date</label>

                <div className="relative">
                  <Controller
                    name="checkInDateTime"
                    control={control}
                    rules={{ required: "CheckIn Time is required" }}
                    defaultValue={currentReservation?.checkInDateTime}
                    render={({ field }) => (
                      <DatePicker
                        placeholderText="Select Date & Time"
                        selected={field.value ? new Date(field.value) : null}
                        onChange={(date) =>
                          field.onChange(date ? getDateTime(date) : null)
                        }
                       dateFormat="yyyy-MM-dd hh:mm aa"
                        timeFormat="hh:mm aa"
                         minDate={new Date()}
                        disabled={currentReservation?.status === "CHECK_IN"}
                        // className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200
                        //                     focus:ring-2 focus:ring-red-300"
                        className={`w-[202px] h-11 rounded-lg p-2 shadow-md border 
                          ${
                            currentReservation?.status === "check_in"
                              ? "bg-gray-100 cursor-not-allowed opacity-60"
                              : "border-gray-200 focus:ring-2 focus:ring-red-300"
                          }`}
                      />
                    )}
                  />

                  <FaRegCalendarAlt
                    className={`absolute right-3 top-3 
                 ${currentReservation?.status === "check_in" ? "text-gray-400" : "text-gray-500"}`}
                  />
                </div>
              </div>
              {stayType !== "LONG" && 
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Check Out Date</label>
                {/* Check-out  Date */}
                <div className="relative">
                  {/* <Controller
                    name="checkOutTime"
                    control={control}
                    rules={{ required: "Date  is required" }}
                    render={({ field }) => (
                      <DatePicker
                        placeholderText="Select Date & Time"
                        selected={field.value ? new Date(field.value) : null}
                        onChange={(date) => field.onChange(date)}
                        showTimeSelect
                        showTimeSelectSide //ui side by side
                        timeFormat="HH:mm"
                        timeIntervals={15} //15 min
                        dateFormat="yyyy-MM-dd HH:mm"
                        //  minDate={new Date()}//  past dates are disabled
                        className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 
                                            focus:ring-2 focus:ring-red-300"
                      />
                    )}
                  /> */}
                  <div className="relative">
                    <Controller
                      name="checkOutDateTime"
                      control={control}
                      defaultValue={
                        currentReservation?.checkOutDateTime || null
                      }
                      rules={{
                        validate: (value) => {
                          if (
                            (stayType === "SECTION" || stayType === "NORMAL") &&
                            !value
                          ) {
                            return "Date Time  is required";
                          }
                          return true;
                        },
                      }}
                      render={({ field }) => (
                        <DatePicker
                          placeholderText="Select Date & Time"
                          selected={field.value ? new Date(field.value) : null}
                          onChange={(date) =>
                            field.onChange(date ? getDateTime(date) : null)
                          }
                          showTimeSelect
                          showTimeSelectSide //ui side by side
                         timeFormat="hh:mm aa"
                          timeIntervals={15} //15 min
                          dateFormat="yyyy-MM-dd hh:mm aa"
                           minDate={new Date()}//  past dates are disabled
                          className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 
                                           focus:ring-2 focus:ring-red-300"
                        />
                      )}
                    />

                    <FaRegCalendarAlt className="absolute right-3 top-3 text-gray-500" />
                  </div>
                </div>
              </div>}

              {/* Update Date Time */}
              {/* {stayType!=="SECTION" && 
               <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Update Date Time</label>
                <div className="relative">
                  <div className="relative">
                    <Controller
                      name="updateDateTime"
                      control={control}
                    
                     
                      render={({ field }) => (
                        <DatePicker
                          placeholderText="Select Date & Time"
                          selected={field.value ? new Date(field.value) : null}
                          onChange={(date) =>
                            field.onChange(date ? getDateTime(date) : null)
                          }
                          showTimeSelect
                          showTimeSelectSide 
                         timeFormat="hh:mm aa"
                          timeIntervals={15} 
                          dateFormat="yyyy-MM-dd hh:mm aa"
                           minDate={new Date()}
                          className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 
                                           focus:ring-2 focus:ring-red-300"
                        />
                      )}
                    />

                    <FaRegCalendarAlt className="absolute right-3 top-3 text-gray-500" />
                  </div>
                </div>
              </div>
              } */}
              
            </div>

            {/* RIGHT COLUMN */}
            <div className="flex flex-col gap-6 ">
                {/* stayType */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Stay Type</label>
                {/* <div className="flex flex-col">
                  <select
                    {...register("stayType", {
                      required: "Type is required",
                    })}
                    defaultValue={currentReservation?.stayType}
                    className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                  >
                    <option value="">Select Stay Type</option>
                    <option value="SECTION">SECTION</option>
                    <option value="NORMAL">NORMAL</option>
                    <option value="LONG">LONG STAY</option>
                  </select>
                  {errors.stayType && (
                    <span className="text-red-600 text-sm">
                      {errors.stayType.message}
                    </span>
                  )}
                </div> */}
                <div className="flex flex-col">
                  <input
                    type="text"
                    disabled
                   value={stayType}
                    className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                    readOnly
                  />
                </div>
              </div>
              {/* Current Rooms */}
              <div className="flex flex-col gap-6 ">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <label className="w-40 text-gray-700">Current Room</label>

                  <div className="flex flex-col">
                    <input
                      type="text"
                      disabled
                      value={roomName || ""}
                      className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                    />
                  </div>
                </div>
              </div>
              {/* Available Rooms */}
              {stayType !== "SECTION" &&
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700 mb-2">New Change Room</label>
                <div className="flex flex-col">
                  <Controller
                    name="roomId"
                    control={control}
                    defaultValue={currentReservation?.roomDetails?.no}
                    rules={{ required: "Room is required" }}
                    render={({ field }) => (
                      <select
                        {...field}
                        className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                      >
                        <option value=""disabled={!!field.value}
                         hidden={!!field.value}>Select Room</option>

                        {Array.isArray(activeRoomList) &&
                          activeRoomList.map((room) => (
                            <option key={room.no} value={room.no}>
                              {room.name}
                            </option>
                          ))}
                      </select>
                    )}
                  />
                  {/* <Controller
                    name="roomId"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <select
                        {...field}
                        onFocus={() => {
                          prevRoomRef.current = field.value;
                        }}
                        onChange={(e) => {
                          const newValue = e.target.value;

                          
                          if (!prevRoomRef.current) {
                            field.onChange(newValue);
                            return;
                          }

                         
                          const ok = window.confirm(
                            "Are you sure you want to change the room?",
                          );

                          if (ok) {
                            field.onChange(newValue); 
                          } else {
                            field.onChange(prevRoomRef.current); // 
                          }
                        }}
                        className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200
                   focus:ring-2 focus:ring-red-300"
                      >
                        <option
                          value=""
                          disabled={!!field.value}
                          hidden={!!field.value}
                        >
                          Select Room
                        </option>

                        {Array.isArray(activeRoomList) &&
                          activeRoomList.map((room) => (
                            <option key={room.no} value={room.no}>
                              {room.name}
                            </option>
                          ))}
                      </select>
                    )}
                  /> */}
                </div>
              </div>
              }

              {/*Discount */}
              {/* <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Discount </label>
                <input
                  type="number"
                   min={0}
                   step={1000}
                  {...register("discount", { valueAsNumber: true, min: { value: 0 }, })}
                  defaultValue={currentReservation?.discount}
                  placeholder="Please Enter a discount amount"
                  onKeyDown={(e) => {
                  if (e.key === "-" || e.key === "e") {
                    e.preventDefault();
                  }
                }}
                  className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                />
              </div> */}

              {/* Price*/}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Price</label>
                <div className="flex flex-col w-[202px]">
                  <input
                    type="number"
                    {...register("price", { valueAsNumber: true })}
                    disabled
                    defaultValue={currentReservation?.price}
                    placeholder="Please Enter a amount"
                    className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                    readOnly
                    value={watch("price")}
                  />
                  {/* {(price || 0) > 0 && (discount || 0) > 0 && (
                    <span className="text-blue-600">
                      Total Amount: {Number(price) - discount} MMK
                    </span>
                  )} */}
                </div>
              </div>
              {/* Extra price */}
              {/* {stayType !== "LONG" && (
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Extra Price</label>

                <input
                  type="number"
                   min={0}
                  step={1000}
                  {...register("extraPrice", { valueAsNumber: true,
                    min: { value: 0}
                   })}
                  // defaultValue={0}
                  //  value={extraPrice === 0 ? "Enter a Extra Price" : extraPrice}
                   placeholder="Enter the Extra Price"
                     onKeyDown={(e) => {
                    if (e.key === "-" || e.key === "e") e.preventDefault();
                  }}
                  className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                />
              </div>
              )} */}

              {/* Amount*/}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Deposit </label>
                   <div className="flex flex-col">
                 <div className="flex gap-1">
                <input
                 min={0}
                 step={1000}
                  type="number"
                  {...register("deposit", { valueAsNumber: true,min: { value: 0 }, })}
                  defaultValue={currentReservation?.deposit || "Please Enter a deposit "}
                  placeholder="Please Enter a deposit  "
                   onKeyDown={(e) => {
                  if (e.key === "-" || e.key === "e") {
                    e.preventDefault();
                  }
                }}
                  className="w-[131px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                />
                    {deposit > 0 && (
                <select
                  {...register("depositType", { required: "Deposit type is required" })}
                  className="w-[71px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                >
                  <option value="">Type</option>
                  <option value="CASH">Cash</option>
                  <option value="KPAY">Kpay</option>
                </select>
                 )}

                </div>
                {errors.depositType && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.depositType.message}
                </p>
              )}
              </div>
              </div>

              {/* Note */}
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <label className="w-40 text-gray-700">Note</label>
                <textarea
                  {...register("note")}
                  defaultValue={currentReservation.guestDetails?.notes}
                  placeholder="Write Something..."
                  className="w-[202px] min-h-[60px] rounded-lg p-2 shadow-md border"
                />
              </div>
            </div>
          </div>

          {/* RELATIONS SECTION */}
           <div className="flex flex-col gap-6 w-full lg:max-w-5xl 2xl:max-w-5xl md:max-w-4xl max-w-8xl">
            <div className="lg:col-span-2 pb-4 grid  md:grid-cols-2 gap-2 border-b-1  ">
               {/* Header */}
              <div className="  grid lg:grid-cols-1 md:grid-cols-2 gap-4">
                <h3 className="font-semibold text-lg text-gray-800">
                  Relations
                </h3>
              </div>
              <div className="flex sm:justify-end mr-8">
              <button
                type="button"
                onClick={() => append({ name: "", phone: "", relation: "" })}
                  className="flex items-center gap-2 text-[var(--color-regal-pink)] hover:opacity-80 transition cursor-pointer "
              >
                <IoMdPersonAdd size={30} />
              </button>
              </div>
            </div>

            {fields.length > 0 &&
              fields.map((item, index) => (
                <div
                  key={item.id}
                      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-center"
                >
                  <input
                    {...register(`contacts.${index}.name`)}
                    placeholder="Name"
                          className="w-full h-11 rounded-lg px-3 shadow-sm border border-gray-200
                     focus:ring-2 focus:ring-red-300 focus:outline-none"  />

                  <input
                    {...register(`contacts.${index}.phone`)}
                    placeholder="Phone"
                            className="w-full h-11 rounded-lg px-3 shadow-sm border border-gray-200
                     focus:ring-2 focus:ring-red-300 focus:outline-none"  />

                  <input
                    {...register(`contacts.${index}.relation`)}
                    placeholder="Relation"
                           className="w-full h-11 rounded-lg px-3 shadow-sm border border-gray-200
                     focus:ring-2 focus:ring-red-300 focus:outline-none"  />

                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="text-red-500 underline flex justify-between w-[202px] ml-24 "
                  >
                    <IoIosRemoveCircleOutline size={30} />
                  </button>
                </div>
              ))}
          </div>

          {/* BUTTONS */}
          <div className="col-span-2 flex justify-end pr-28 gap-4 mt-6  mr-5">
            <button
              type="button"
              onClick={() => navigate("/dashboard/reservation")}
              className="w-[100px] border rounded-md px-6 py-2 text-[#C39596]"
            >
              Cancel
            </button>

            <button
              type="submit"
              className=" w-[100px] px-4 py-2 text-white bg-[var(--color-regal-pink)] rounded-lg hover:bg-red-700 cursor-pointer"
            >
              Confirm
              {isSubmitting && (
                <FaSpinner className="animate-spin ml-2 size-6" />
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReservationEdit;
