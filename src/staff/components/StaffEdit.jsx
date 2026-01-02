import React from "react";
import { useEditStaff } from "../hooks/useEditStaff";
import { Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaRegCalendarAlt, FaSpinner } from "react-icons/fa";
import { Link } from "react-router-dom";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import { FaCamera } from "react-icons/fa";
const StaffEdit = () => {
  const {
    register,
    handleSubmit,
    isSubmitting,
    handleUpdateStaff,
    errors,
    currentStaff,
    control,
    preview,
    nrcPreview,
    handleLogoChange,
    handleNRCChange,
    navigate,
  } = useEditStaff();

  //  console.log("    currentStaff", currentStaff)

  return (
    <div className="p-4 sm:p-4 md:p-6 lg:p-0 mt-6 flex flex-col md:mt-3  xl:p-0   ">
      <div className="flex items-center gap-2 text-2xl font-medium  mb-6 xl:p-6 lg:p-2 ">
        <Link
          to="/dashboard/staff"
          className="text-2xl font-medium  hover:text-red-500 underline"
        >
          Staff Update
        </Link>
        <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
        <span className="text-gray-600 ">
          {currentStaff?.name || "None"}
        </span>
      </div>
      <form
        onSubmit={handleSubmit(handleUpdateStaff)}
        className="bg-white shadow-xl rounded-2xl p-6 md:p-8 lg:p-5   grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-2 gap-8 lg:gap-6 xl:mx-6 lg:mx-4"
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
                                       {preview ? (
                                         <img
                                           src={preview}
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
            <label className="w-full sm:w-32 lg:w-14 xl:w-28  md:w-36 text-gray-700 ">
              Name
            </label>
            <div className="flex flex-col">
              <input
                type="text"
                {...register("name", { required: "Name is required" })}
                defaultValue={currentStaff?.name}
                placeholder="Please Enter a Name"
                className="w-[200px] lg:w-[200px]  md:w-[250px] xl:w-[250px]  border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
              />
              {errors.name && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.name.message}
                </span>
              )}
            </div>
          </div>

          {/* Father Name*/}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4  md:gap-20 lg:gap-4 xl:gap-4 ">
            <label className="w-full sm:w-32 lg:w-14 xl:w-28 md:w-36 text-gray-700">
              Father Name
            </label>
            <div className="flex flex-col">
              <input
                type="text"
                {...register("fatherName", {
                  required: "Father Name is required",
                })}
                defaultValue={currentStaff?.fatherName}
                placeholder="Please Enter FatherName"
                className="w-[200px] lg:w-[200px]  md:w-[250px] xl:w-[250px]  border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
              />
              {errors.fatherName && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.fatherName.message}
                </span>
              )}
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4  md:gap-20 lg:gap-4 xl:gap-4">
            <label className="w-full sm:w-32 lg:w-14 xl:w-28 md:w-36 text-gray-700">
              Email
            </label>

            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              defaultValue={currentStaff?.email}
              placeholder="Please Enter an Email"
              className="w-[200px] lg:w-[200px]  md:w-[250px] xl:w-[250px]  border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div>

          {/* Password*/}
          {/* <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4  md:gap-20 lg:gap-4 xl:gap-4">
            <label className="w-full sm:w-32 lg:w-14 xl:w-28 md:w-36 text-gray-700">
              Password
            </label>
            <div className="flex flex-col">
              <input
                type="text"
                {...register("password", { required: "Password is required" })}
                defaultValue={currentStaff?.password}
                placeholder="Please Enter Password"
                className="w-[200px] lg:w-[200px]  md:w-[250px] xl:w-[250px]  border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
              />
              {errors.password && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.password.message}
                </span>
              )}
            </div>
          </div> */}
            {/* NRC */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4  md:gap-20 lg:gap-4 xl:gap-4">
            <label className="w-full sm:w-32 lg:w-14 xl:w-28 md:w-36 text-gray-700">
              NRC
            </label>
            <div className="flex flex-col">
              <input
                type="text"
                {...register("nrc", { required: "NRC is required" })}
                defaultValue={currentStaff?.nrc}
                placeholder="Please Enter nrc"
                className="w-[200px] lg:w-[200px]  md:w-[250px] xl:w-[250px]  border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
              />
              {errors.nrc && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.nrc.message}
                </span>
              )}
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
                        { nrcPreview ? (
                          <img
                            src={ nrcPreview}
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
           {/* Phone Number*/}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4  md:gap-20 lg:gap-4 xl:gap-4">
            <label className="w-full sm:w-32 lg:w-14 xl:w-28 md:w-36 text-gray-700">
              Phone Number
            </label>
            <div className="flex flex-col">
              <input
                type="tel"
                {...register("phoneNumber", {
                  required: "phoneNumber is required",
                })}
                defaultValue={currentStaff?.phoneNumber}
                placeholder="Please Enter phoneNumber"
                className="w-[200px] lg:w-[200px]  md:w-[250px] xl:w-[250px]  border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
              />
              {errors.phoneNumber && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.phoneNumber.message}
                </span>
              )}
            </div>
          </div>
          {/* Address */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-20 lg:gap-4 xl:gap-4">
            <label className="w-full sm:w-32 lg:w-14 xl:w-28 md:w-36 text-gray-700 ">
              Address
            </label>
            <div className="flex flex-col">
              <textarea
                type="text"
                {...register("address", { required: "Address is required" })}
                defaultValue={currentStaff?.address}
                placeholder="Please Enter a address"
                className="w-[200px] lg:w-[200px]  md:w-[250px] xl:w-[250px]  border rounded-lg p-2  shadow-sm focus:ring-2 focus:ring-red-300"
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
            <label className="w-full sm:w-32 lg:w-14 xl:w-28 md:w-36  text-gray-700">
              Date of Birth
            </label>
            <div className="flex flex-col">
              <div className="relative  ">
                <Controller
                  name="birthDate"
                  control={control}
                  rules={{ required: "Date of Birth is required" }}
                  defaultValue={currentStaff?.birthDate}
                  render={({ field }) => (
                    <DatePicker
                      placeholderText="Select Date"
                      selected={field.value}
                      onChange={(date) => field.onChange(date)}
                      dateFormat="MM/dd/yyyy"
                      className="w-[200px] lg:w-[200px]  md:w-[250px] xl:w-[250px]  border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                    />
                  )}
                />

                <FaRegCalendarAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>

              {errors.birthDate && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.birthDate.message}
                </span>
              )}
            </div>
          </div>

          {/* Position*/}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-20 lg:gap-4 xl:gap-4">
            <label className="w-full sm:w-32 lg:w-14 xl:w-28 md:w-36 text-gray-700 ">
              Position
            </label>
            <div className="flex flex-col">
              <input
                type="text"
                {...register("position", { required: "Position is required" })}
                defaultValue={currentStaff?.position}
                placeholder="Please Enter a position"
                className="w-[200px] lg:w-[200px]  md:w-[250px] xl:w-[250px]  border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
              />
              {errors.position && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.position.message}
                </span>
              )}
            </div>
          </div>
          {/* role */}

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-20 lg:gap-4 xl:gap-4">
            <label className="w-full sm:w-32 lg:w-14 xl:w-28 md:w-36 text-gray-700 ">
              Role
            </label>
            <div className="flex flex-col">
              <select
                {...register("role", { required: "Role is required" })}
                className="w-[200px] lg:w-[200px]  md:w-[250px] xl:w-[250px]  border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                defaultValue={currentStaff?.role}
              >
                {" "}
                <option value="" disabled>
                  Select Role
                </option>
                <option value="SUPER_ADMIN">Super Admin</option>
                <option value="ADMIN">Admin</option>
                <option value="MANAGER">Manager</option>
                <option value="STAFF">Staff</option>
              </select>
              {errors.role && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.role.message}
                </span>
              )}
            </div>
          </div>

        
          {/* Joined Date */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4  md:gap-20 lg:gap-4 xl:gap-4">
            <label className="w-full sm:w-32 lg:w-14 xl:w-28 md:w-36  text-gray-700">
              Joined Date
            </label>
            <div className="flex flex-col">
              <div className="relative  ">
                <Controller
                  name="joinDate"
                  control={control}
                  rules={{ required: "Date of Birth is required" }}
                  render={({ field }) => (
                    <DatePicker
                      placeholderText="Select Date"
                      selected={field.value}
                      onChange={(date) => field.onChange(date)}
                      dateFormat="MM/dd/yyyy"
                      className="w-[200px] lg:w-[200px]  md:w-[250px] xl:w-[250px]  border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                    />
                  )}
                />
                {/* Calendar Icon */}
                <FaRegCalendarAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>
              {errors.joinDate && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.joinDate.message}
                </span>
              )}
            </div>
          </div>

          {/* Note*/}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4  md:gap-20 lg:gap-4 xl:gap-4">
            <label className="w-full sm:w-32 lg:w-14 xl:w-28 md:w-36  text-gray-700">
              Note
            </label>

            <textarea
              type="text"
              {...register("notes", { required: "notes is required" })}
              defaultValue={currentStaff?.notes}
              placeholder="Please Enter a address"
              className="w-[200px] lg:w-[200px]  md:w-[250px] xl:w-[250px]  border rounded-lg p-2  shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div>
          {/* Confirm Button */}
          <div className="flex xl:gap-32 lg:gap-20 md:gap-48  justify-start items-center py-5 ">
            <div className=""></div>
            <div className="flex gap-4 lg:gap-2">
              <button
                type="button"
                className="w-[100px] border rounded-md px-6 py-2 text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] cursor-pointer"
                onClick={() => navigate("/dashboard/staff")}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-[100px] border  inline-flex justify-center items-center text-center rounded-md px-3 py-2 text-white bg-[var(--color-regal-pink)] focus:ring-red-700 focus:border-red-500"
              >
                Confirm
                {isSubmitting && (
                  <FaSpinner className="animate-spin ml-2  size-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default StaffEdit;
