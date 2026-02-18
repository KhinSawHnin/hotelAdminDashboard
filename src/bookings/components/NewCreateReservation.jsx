import { Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaRegCalendarAlt, FaSpinner } from "react-icons/fa";
import { useCreateReservation } from "../../bookings/hooks/useCreateReservation";
import { IoIosRemoveCircleOutline, IoMdPersonAdd } from "react-icons/io";
import { getDateTime } from "../../utils/date";
import { SiSearxng } from "react-icons/si";

const NewCreateReservation = () => {
  const {
    register,
    handleSubmit,
    handleNewReservation,
    control,
    errors,
    isSubmitting,
    activeRoomList,
    fields,
    append,
    remove,
    message,
    navigate,
    watch,
    price,
    stayType,
    // discount,
    deposit,
    handleCheckGuest,
  } = useCreateReservation();
  // console.log("Current message:", message);
  // console.log("Current statusGuestData:", statusGuestData);

  return (
    <div className="p-4 sm:p-4 md:p-6 lg:p-6 w-full flex flex-col  mx-2 lg:py-0 mt-2   xl:p-4">
      <form
        onSubmit={handleSubmit(handleNewReservation)}
        className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 md:p-10 w-full grid grid-cols-1 gap-6 pl-10"
      >
        {/* Popup Message */}

        {message && (
          <div
            className={`p-3 rounded text-xl font-bold ${
              message.includes("Create New Guest")
                ? "bg-blue-600 text-white"
                : message.toLowerCase().includes("restricted")
                  ? "bg-regal-pink text-white"
                  : message.toLowerCase().includes("warning")
                    ? "bg-yellow-500 text-white"
                    : message.toLowerCase().includes("okay")
                      ? "bg-green-500 text-white"
                      : ""
            }`}
          >
            {message}
          </div>
        )}

        {/* LEFT + RIGHT COLUMNS  */}
        <div className="col-span-2 pb-4 grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-6 ">
            {/* NRC */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label className="w-40 text-gray-700">
                NRC Or Passport<span className="text-red-500"> *</span>
              </label>
              <div className="flex flex-col relative">
                <input
                  type="text"
                  {...register("guestNrc", { required: "NRC is required" })}
                  placeholder=" Enter a NRC"
                  className="w-[202px] h-11   rounded-lg px-1 py-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                />
                <span
                  onClick={handleCheckGuest}
                  className="
        absolute right-1 ml-2 top-1/2 -translate-y-1/2
        text-sm font-medium 
        cursor-pointer select-none
        hover:text-red-600
        active:scale-95
        transition    px-1 py-0.5 
      "
                >
                  <SiSearxng className="text-regal-pink text-2xl font-semibold hover:scale-110 transition-transform duration-200" />
                </span>
                {errors.guestNrc && (
                  <span className="text-red-600 text-sm">
                    {errors.guestNrc.message}
                  </span>
                )}
              </div>
            </div>
            {/* Name */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label className="w-40 text-gray-700">
                Guest Name<span className="text-red-500"> *</span>
              </label>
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

            {/* phone */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label className="w-40 text-gray-700">
                Phone<span className="text-red-500"> *</span>
              </label>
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
              <label className="w-40 text-gray-700">
                Stay Type<span className="text-red-500"> *</span>
              </label>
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
              <label className="w-40 text-gray-700">
                Check in Date<span className="text-red-500"> *</span>
              </label>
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
                          // console.log("Raw selected date:", date);
                          // console.log("Formatted date:", getDateTime(date));
                          field.onChange(getDateTime(date)); // save formatted string
                        }}
                        showTimeSelect
                        showTimeSelectSide //ui side by side
                        timeFormat="hh:mm aa"
                        timeIntervals={15} //15 min
                        dateFormat="yyyy-MM-dd hh:mm aa"
                        minDate={new Date()} //  past dates are disabled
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
              <label className="w-40 text-gray-700">
                Check Out Time
                <span
                  className={`text-red-500 ${
                    stayType === "SECTION" || stayType === "NORMAL"
                      ? "inline"
                      : "hidden"
                  }`}
                >
                  *
                </span>
              </label>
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
                          // console.log("Raw selected date:", date);
                          // console.log("Formatted date:", getDateTime(date));
                          field.onChange(getDateTime(date)); // save formatted string
                        }}
                        showTimeSelect
                        showTimeSelectSide //ui side by side
                        timeFormat="hh:mm aa"
                        timeIntervals={15} //15 min
                        dateFormat="yyyy-MM-dd hh:mm aa"
                        minDate={new Date()} //  past dates are disabled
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
              <label className="w-40 text-gray-700">
                Available Rooms<span className="text-red-500"> *</span>
              </label>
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
                    <option key={n} value={n}>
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
            {/* <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label className="w-40 text-gray-700">Discount </label>
              <input
                type="number"
                min={0}
                step={1000}
                {...register("discount", {
                  valueAsNumber: true,
                  min: { value: 0 },
                })}
                // value={discount === 0 ? "Enter a discount amount" : discount}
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
              <label className="w-40 text-gray-700">
                {/* {stayType === "LONG" ? "Price Per Night" : "Price"} */}
                Price
              </label>
              <div className="flex flex-col w-[202px]">
                <input
                  type="number"
                  {...register("price", { valueAsNumber: true })}
                  placeholder="Auto-calculated"
                  className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300 bg-gray-50"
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

            {/* Deposit*/}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label className="w-40 text-gray-700">Deposit</label>
                <div className="flex flex-col">
              <div className="flex gap-1">
                <input
                  min={0}
                  step={1000}
                  type="number"
                  {...register("deposit", {
                    valueAsNumber: true,
                    min: { value: 0, message: "Deposit cannot be negative" },
                  })}
                  placeholder="Enter deposit"
                  onKeyDown={(e) => {
                    if (e.key === "-" || e.key === "e") e.preventDefault();
                  }}
                  className="w-[131px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                />
              
               {deposit > 0 && (
                <select
                  {...register("depositType",  { required: "Deposit type is required" })}
                  className="w-[71px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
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
                placeholder="Write Something..."
                className="w-[202px] min-h-[60px] rounded-lg p-2 shadow-md border"
              />
            </div>
          </div>
        </div>

        {/* RELATIONS SECTION */}
        <div className="flex flex-col gap-6 w-full lg:max-w-5xl 2xl:max-w-5xl md:max-w-4xl max-w-8xl">
          <div>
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
                  <IoMdPersonAdd size={26} />
                  <span className="hidden sm:inline text-sm font-medium">
                    Add
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Fields */}
          {fields.length > 0 &&
            fields.map((item, index) => (
              <>
                <div className="flex items-center">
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
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="flex items-center md:justify-start lg:justify-end text-red-500
                     hover:text-red-700 transition cursor-pointer"
                  >
                    <IoIosRemoveCircleOutline
                      size={28}
                      className="md:mt-8 lg:mt-0"
                    />
                    <span className="ml-2  lg:inline text-sm md:mt-8 lg:mt-0">
                      Remove
                    </span>
                  </button>
                </div>
              </>
            ))}
        </div>

        {/* BUTTONS */}
        <div className="col-span-2 flex justify-end xl:pr-38 lg:pr-28 md:lg:pr-0 gap-4 mt-6  mr-5">
          <div className=""></div>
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
  );
};

export default NewCreateReservation;
