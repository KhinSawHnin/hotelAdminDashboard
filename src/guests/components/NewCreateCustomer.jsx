import { Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaRegCalendarAlt, FaSpinner } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useCreateGuest } from "../hooks/useCreateGuest";
import { FaCamera } from "react-icons/fa";
const NewCreateCustomer = () => {
  const {
    register,
    handleNewGuest,
    isSubmitting,
    errors,
    handleSubmit,
    navigate,
    control,
    imagePreview,
    nrcPreview,
    handleLogoChange,
    handleNRCChange
  } = useCreateGuest();

  return (
    <>
      <div className="p-4 sm:p-4 md:p-6 lg:p-6 w-full flex flex-col  mx-2 lg:py-0 mt-2   xl:p-4">
        <form
          onSubmit={handleSubmit(handleNewGuest)}
          className="bg-white shadow-xl rounded-2xl p-6 md:p-8 lg:p-5   grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-2 gap-8 lg:gap-6 md:grid-cols-1"
        >
          {/* left Column */}
          <div className="flex flex-col gap-6 pl-6 xl:items-start md:items-center lg:items-start lg:p-2">
            {/* Image Upload */}
            <label
                     htmlFor="guest-image"
                     className="flex flex-col items-center justify-center bg-gray-300 rounded-xl 
                               lg:w-[200px] xl:w-[270px] h-32 w-[160px] sm:h-48 md:h-52 md:w-[380px] 
                               lg:h-[150px] cursor-pointer"
                   >
                     {imagePreview ? (
                       <img
                         src={imagePreview}
                         alt="guest image preview"
                         className="h-full w-full object-cover rounded-xl"
                       />
                     ) : (
                       <>
                         <FaCamera className="w-8 h-8 text-gray-500" />
                         <div className="text-center mt-2 text-gray-600 text-xs">
                           please upload an image
                         </div>
                       </>
                     )}
           
                     <input
                       id="guest-image"
                       type="file"
                       accept="image/*"
                       
                       className="hidden"
                     
                     onChange={handleLogoChange}
                     />
                   </label>

            {/* Name */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-20 lg:gap-4 xl:gap-4 ">
              <label className="w-full sm:w-32 lg:w-20 xl:w-28 md:w-32 text-gray-700 ">
                Name
              </label>
              <div className="flex flex-col ">
                <input
                  type="text"
                  {...register("name", { required: "Name is required" })}
                  placeholder="Please Enter a Name"
                  className="w-[200px] lg:w-[235px] xl:w-[250px]  md:w-[250px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                />
                {errors.name && (
                  <p className="text-red-500">{errors.name.message}</p>
                )}
              </div>
            </div>
            {/* Email */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-20 lg:gap-4 xl:gap-4 ">
              <label className="w-full sm:w-32 lg:w-20 xl:w-28 md:w-32 text-gray-700">
                Email
              </label>
              <div className="flex flex-col">
                <input
                  type="email"
                  {...register("email", { required: "Email is required" })}
                  placeholder="Please Enter an Email"
                  className="w-[200px] lg:w-[235px] xl:w-[250px] md:w-[250px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                />
              </div>
            </div>

            {/* Phone*/}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-20 lg:gap-4 xl:gap-4 ">
              <label className="w-full sm:w-32 lg:w-20 xl:w-28 md:w-32 text-gray-700">
                Phone
              </label>
              <div className="flex flex-col ">
                <input
                  type="phone"
                  {...register("phone", { required: "Phone is required" })}
                  placeholder="Please Enter phone"
                  className="w-[200px] lg:w-[235px]  xl:w-[250px] md:w-[250px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                />
                {errors.phone && (
                  <p className="text-red-500">{errors.phone.message}</p>
                )}
              </div>
            </div>
            {/* occupation */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-20 lg:gap-4 xl:gap-4 ">
              <label className="w-full sm:w-32 lg:w-20 xl:w-28 md:w-32 text-gray-700">
                Occupation
              </label>
              <div className="flex flex-col">
                <input
                  type="text"
                  {...register("occupation")}
                  placeholder="Please Enter a Occupation"
                  className="w-[200px] border  lg:w-[235px] xl:w-[250px]  md:w-[250px]  rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                />
              </div>
            </div>
             {/* NRC */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-20 lg:gap-4 xl:gap-4 ">
            <label className="w-full sm:w-32 lg:w-14 xl:w-28 md:w-36 text-gray-700">NRC Image</label>
           <label
          htmlFor="nrc-image"
          className="flex flex-col items-center justify-center bg-gray-300 rounded-md w-64 h-16
                    cursor-pointer"
        >
          {nrcPreview ? (
            <img
              src={nrcPreview}
              alt="staff image preview"
              className="w-full h-full object-cover object-center rounded-xl"
            />
          ) : (
            <>
              <FaCamera className="size-4 text-gray-500" />
              <div className="text-center mt-2 text-gray-600 text-xs">
                please upload an NRC image
              </div>
            </>
          )}

          <input
            id="nrc-image"
            type="file"
            accept="image/*"
            
            className="hidden"
          
          onChange={handleNRCChange}
          />
        </label>
</div>
          </div>

          {/* Right Column */}

          <div className="flex flex-col gap-2 sm:gap-6 lg:pt-4 md:items-center md:pl-6 xl:items-start">
            
            {/* NRC */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-20 lg:gap-4 xl:gap-4 ">
              <label className="w-full sm:w-32 lg:w-20 xl:w-28 md:w-32 text-gray-700">
                NRC
              </label>
              <div className="flex flex-col">
                <input
                  type="text"
                  {...register("nrc", { required: "Nrc is required" })}
                  placeholder="Please Enter nrc"
                  className="w-[200px] lg:w-[230px] md:w-[250px] xl:w-[250px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                />
                {errors.nrc && (
                  <span className="text-red-500 text-xs mt-1 sm:mt-0">
                    {errors.nrc.message}
                  </span>
                )}
              </div>
            </div>
            {/* Address */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-20 lg:gap-4 xl:gap-4">
              <label className="w-full sm:w-32 lg:w-20 xl:w-28 md:w-32 text-gray-700">Address
              </label>
              <div className="flex flex-col">
                <textarea
                  type="text"
                  {...register("address", { required: "Address is required" })}
                  placeholder="Please Enter a address"
                  className="w-[200px] md:w-[240px] lg:w-[235px]  xl:w-[250px]
             border rounded-lg p-2 shadow-sm
             focus:ring-2 focus:ring-red-300"
                />
                {errors.address && (
                  <span className="text-red-500 text-xs mt-1 sm:mt-0">
                    {errors.address.message}
                  </span>
                )}
              </div>
            </div>
            {/* Date of Birth */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-20 lg:gap-4 xl:gap-4 ">
              <label className="w-full sm:w-32 lg:w-20 xl:w-28  md:w-32  text-gray-700">
                Date of Birth
              </label>
              <div className="flex flex-col">
                <div className="relative  ">
                  <Controller
                    name="birthDate"
                    control={control}
                    rules={{ required: "Date of Birth is required" }}
                    render={({ field }) => (
                      <DatePicker
                        placeholderText="Select Date"
                        selected={field.value}
                        onChange={(date) => field.onChange(date)}
                        dateFormat="MM/dd/yyyy"
                        className="w-[200px] lg:w-[235px]  md:w-[250px] xl:w-[250px]  border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                      />
                    )}
                  />
                  {/* Calendar Icon */}
                  <FaRegCalendarAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                </div>
                {errors.birthDate && (
                  <span className="text-red-500 text-xs mt-1 sm:mt-0">
                    {errors.birthDate.message}
                  </span>
                )}
              </div>
            </div>

            {/* Passport*/}

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-20 lg:gap-4 xl:gap-4">
              <label className="w-full sm:w-32 lg:w-20 xl:w-28 md:w-32 text-gray-700 ">
                Passport
              </label>
              <div className="flex flex-col">
                <input
                  type="text"
                  {...register("passport", {
                    required: "Passport is required",
                  })}
                  placeholder="Please Enter nrc"
                  className="w-[200px] lg:w-[230px]  md:w-[250px] xl:w-[250px]  border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                />
                {errors.nrc && (
                  <span className="text-red-500 text-xs mt-1 sm:mt-0">
                    {errors.nrc.message}
                  </span>
                )}
              </div>
            </div>

            {/* maritalStatus */}

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-20 lg:gap-4 xl:gap-4">
              <label className="w-full sm:w-32 lg:w-20 xl:w-28 md:w-32 text-gray-700 ">
                Material
              </label>
              <div className="flex flex-col">
                <select
                  {...register("maritalStatus", {
                    required: "maritalStatus is required",
                  })}
                  className="w-[200px] border lg:w-[230px] md:w-[250px] xl:w-[250px] rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                  defaultValue=""
                >
                  <option value="single">Single</option>
                  <option value="married">Married</option>
                </select>
              </div>
            </div>


            {/* Note*/}

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-20 lg:gap-4 xl:gap-4 ">
              <label className="w-full sm:w-32 lg:w-20 xl:w-28 md:w-32  text-gray-700">
                Note
              </label>

              <textarea
                type="text"
                {...register("notes", { required: "notes is required" })}
                placeholder="Please Enter Note"
                className="w-[200px] lg:w-[230px] md:w-[250px] xl:w-[250px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
              />
            </div>
            {/* Confirm Button */}
            <div className="flex xl:gap-32 lg:gap-20 md:gap-48  justify-start items-center py-5 ">
              <div className=""></div>
              <div className="flex gap-4 lg:gap-2">
                <button
                  type="button"                  className="w-[100px] border rounded-md px-6 py-2 text-regal-pink focus:ring-regal-pink focus:border-regal-pink cursor-pointer"
                  onClick={() => navigate("/dashboard/guests")}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-[100px] border  inline-flex justify-center items-center text-center rounded-md px-3 py-2 text-white bg-regal-pink focus:ring-red-700 focus:border-red-500"
                >
                  Confirm{" "}
                  {isSubmitting && (
                    <FaSpinner className="animate-spin ml-2  size-6" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default NewCreateCustomer;
