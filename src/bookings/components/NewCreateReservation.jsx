import { Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaRegCalendarAlt, FaSpinner } from "react-icons/fa";
import { useCreateReservation } from "../../bookings/hooks/useCreateReservation";
import { IoIosRemoveCircleOutline, IoMdPersonAdd } from "react-icons/io";
import { getDateTime } from "../../utils/date";
import { useEffect } from "react";

const NewCreateReservation = () => {
  const {
    register,
    handleNewReservation,
    isSubmitting,
    handleSubmit,
    activeRoomList,
    control,
    message,
    navigate,
    fields,
    append,
    remove,
    errors,
    getGuestLimit,
    watch,
    setValue,
    isSection,
  } = useCreateReservation();

  // const guestLimit = getGuestLimit(roomListName.price);
  const selectedRoomId = watch("roomId");
  const stayType = watch("stayType");

  const selectedRoomList = Array.isArray(activeRoomList)
    ? activeRoomList.find((room) => Number(room.no) === Number(selectedRoomId))
    : null;

  const priceList = Number(selectedRoomList?.price);
  const priceDouble = Number(activeRoomList?.price);
  // console.log("Converted price:", price);

  const guestLimit = getGuestLimit(priceList || priceDouble);
  // console.log("guestLimit:", guestLimit);

  // console.log(" roomListName is", roomListName);
  //  console.log(getToday("2025-11-22"));
  //  console.log(getDateTime(""))
  // console.log("filed",fields.name)
  useEffect(() => {
    if (stayType !== "SECTION") {
      setValue("checkOutDateTime", null);
    }
  }, [stayType, setValue]);
  return (
    <div className="mx-2 lg:py-0 mt-2 w-full xl:p-4">
      <div className="p-4 sm:p-4 md:p-6 lg:p-3 mt-3 w-full flex flex-col md:mt-3 xl:mt-0 xl:pt-0 xl:p-0">
        <form
          onSubmit={handleSubmit(handleNewReservation)}
          className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 md:p-10 w-full grid grid-cols-1 gap-6 pl-10"
        >
          {/* Popup Message */}
          {message && (
            <div className="col-span-2 mt-2 p-3 bg-red-100 text-red-700 border border-red-300 rounded">
              <span className="flex items-center gap-2">{message}</span>
            </div>
          )}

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
                    {...register("guestName", { required: "Name is required" })}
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
                <label className="w-40 text-gray-700">NRC</label>
                <div className="flex flex-col">
                  <input
                    type="text"
                    {...register("guestNrc", { required: "NRC is required" })}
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
                    {...register("phone", { required: "Phone No is required" })}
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

              {/* stayType */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Stay Type</label>
                <div className="flex flex-col">
                  <select
                    {...register("stayType", { required: "Type is required" })}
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
                </div>
              </div>

              {/* Check-in */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Check in Date</label>
                <div className="flex flex-col">
                  <div className="relative">
                    <Controller
                      name="checkInDateTime"
                      control={control}
                      rules={{ required: "Date Time  is required" }}
                      render={({ field }) => (
                        <DatePicker
                          placeholderText="Select Date & Time"
                          selected={field.value ? new Date(field.value) : null}
                          onChange={(date) => {
                            console.log("Raw selected date:", date);
                            console.log("Formatted date:", getDateTime(date));
                            field.onChange(getDateTime(date)); // save formatted string
                          }}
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
                    />

                    <FaRegCalendarAlt className="absolute right-3 top-3 text-gray-500" />
                  </div>
                  {errors.checkInDateTime && (
                    <span className="text-red-600 text-sm">
                      {errors.checkInDateTime.message}
                    </span>
                  )}
                </div>
              </div>

              {/* Check-out Dates */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Check Out Time</label>
                <div className="flex flex-col">
                  <div className="relative">
                    <Controller
                      name="checkOutDateTime"
                      control={control}
                      defaultValue={null}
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
                          onChange={(date) => {
                            console.log("Raw selected date:", date);
                            console.log("Formatted date:", getDateTime(date));
                            field.onChange(getDateTime(date)); // save formatted string
                          }}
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
                    />

                    <FaRegCalendarAlt className="absolute right-3 top-3 text-gray-500" />
                  </div>
                  {errors.checkOutDateTime && (
                    <span className="text-red-600 text-sm">
                      {errors.checkOutDateTime.message}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="flex flex-col gap-6 ">
              {/* Available Rooms */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Available Rooms</label>
                <div className="flex flex-col">
                  <select
                    {...register("roomId", {
                      valueAsNumber: true,
                      required: "Room is required",
                    })}
                    className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300 overflow-y-auto "
                  >
                    <option value="">Select Room</option>

                    {Array.isArray(activeRoomList) &&
                      activeRoomList.map((roomName) => (
                        <option key={roomName.no} value={roomName.no}>
                          {roomName.name}
                        </option>
                      ))}
                  </select>
                  {errors.roomId && (
                    <span className="text-red-600 text-sm">
                      {errors.roomId.message}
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
                    className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                  >
                    <option value="">No of Guests</option>

                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n} disabled={n > guestLimit}>
                        {n}
                      </option>
                    ))}
                  </select>
                  {errors.noOfGuests && (
                    <span className="text-red-600 text-sm">
                      {errors.noOfGuests.message}
                    </span>
                  )}
                </div>
              </div>

              {/*Discount Amount*/}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Discount Amount</label>
                <input
                  type="number"
                  {...register("discount", { valueAsNumber: true })}
                  placeholder="Please Enter a discount amount"
                  className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                />
              </div>

              {/* Amount*/}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">
                  {stayType === "LONG" ? "Price Per Night" : "Price"}
                </label>

                <input
                  type="number"
                  {...register("price", { valueAsNumber: true })}
                  placeholder="Please Enter a amount"
                  className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                  // readOnly={!isSection}
                />
              </div>

              {/* Amount*/}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label className="w-40 text-gray-700">Deposit Amount</label>
                <input
                  type="number"
                  {...register("deposit", { valueAsNumber: true })}
                  placeholder="Please Enter a deposit amount "
                  className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                />
              </div>

              {/* Note */}
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <label className="w-40 text-gray-700">Note</label>
                <textarea
                  {...register("note")}
                  placeholder="Write Something..."
                  className="w-[202px] min-h-[60px] rounded-lg p-2 shadow-md border"
                />
              </div>
            </div>
          </div>

          {/* RELATIONS SECTION */}
          {/* <div className="flex flex-col gap-6  ">
            <div className="flex items-center justify-between  mb-2 border-b  lg:mr-28 md:mr-0">
              <h3 className="font-semibold text-lg   pb-1 mb-2">Relations</h3>
              <button
                type="button"
                onClick={() => append({ name: "", phone: "", relation: "" })}
                className=" text-[var(--color-regal-pink)] underline flex items-center gap-1 mb-2"
              >
                <IoMdPersonAdd size={30} />
              </button>
            </div>

            {fields.length > 0 &&
              fields.map((item, index) => (
                <div
                  key={item.id}
                  className="grid lg:grid-cols-4 md:grid-cols-4  gap-10 md:gap-3 mb-4 items-center"
                >
                  <input
                    {...register(`contacts.${index}.name`)}
                    placeholder="Name"
                  className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                  />

                  <input
                    {...register(`contacts.${index}.phone`)}
                    placeholder="Phone"
                  className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                  />

                  <input
                    {...register(`contacts.${index}.relation`)}
                    placeholder="Relation"
                  className="w-[202px] h-11   rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                  />

                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="text-red-500 underline flex justify-between w-[202px] lg:ml-24  md:ml-29 "
                  >
                    <IoIosRemoveCircleOutline size={30} />
                  </button>
                </div>
              ))}
          </div> */}
    <div className="flex flex-col gap-6">
  {/* Header */}
  <div className="flex items-center justify- border-b pb-3 gap-3">
    <h3 className="font-semibold text-lg text-gray-800">
      Relations
    </h3>

    <button
      type="button"
      onClick={() => append({ name: "", phone: "", relation: "" })}
      className="flex items-center gap-2 text-[var(--color-regal-pink)] hover:opacity-80 transition"
    >
      <IoMdPersonAdd size={26} />
      <span className="hidden sm:inline text-sm font-medium">
        Add
      </span>
    </button>
  </div>

  {/* Fields */}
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
                     focus:ring-2 focus:ring-red-300 focus:outline-none"
        />

        <input
          {...register(`contacts.${index}.phone`)}
          placeholder="Phone"
          className="w-full h-11 rounded-lg px-3 shadow-sm border border-gray-200
                     focus:ring-2 focus:ring-red-300 focus:outline-none"
        />

        <input
          {...register(`contacts.${index}.relation`)}
          placeholder="Relation"
          className="w-full h-11 rounded-lg px-3 shadow-sm border border-gray-200
                     focus:ring-2 focus:ring-red-300 focus:outline-none"
        />

        <button
          type="button"
          onClick={() => remove(index)}
          className="flex items-center justify-start lg:justify-end text-red-500
                     hover:text-red-700 transition"
        >
          <IoIosRemoveCircleOutline size={28} />
          <span className="ml-2 hidden lg:inline text-sm">
            Remove
          </span>
        </button>
      </div>
    ))}
</div>


          {/* BUTTONS */}
          <div className="col-span-2 flex justify-end xl:pr-38 lg:pr-28 md:lg:pr-0 gap-4 mt-6  mr-5">
            <button
              type="button"
              onClick={() => navigate("/dashboard/reservation")}
              className="w-[100px] border rounded-md px-6 py-2 text-[#C39596] cursor-pointer"
            >
              Cancel
            </button>
                 <button
                  type="submit"
                  className="w-[100px] border  inline-flex justify-center items-center text-center rounded-md px-3 py-2 text-white bg-regal-pink focus:ring-red-700 focus:border-red-500 cursor-pointer"
                >
                  Confirm{" "}
                  {isSubmitting && (
                    <FaSpinner className="animate-spin ml-2  size-6" />
                  )}
                </button>
          </div>
        

        </form>
      </div>
    </div>
  );
};

export default NewCreateReservation;
