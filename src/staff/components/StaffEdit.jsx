import React from 'react'
import { useEditStaff } from '../hooks/useEditStaff'
import { Controller} from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaRegCalendarAlt, FaSpinner } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { MdKeyboardDoubleArrowRight } from 'react-icons/md';
const StaffEdit = () => {

    const {register,
    handleSubmit,
    isSubmitting,
    handleUpdateStaff,
    errors,
    currentStaff,
     control,
     navigate
     }=useEditStaff();

    //  console.log("    currentStaff", currentStaff)

    
  return (
    <div className="p-4 sm:p-4 md:p-6 lg:p-6 xl:p-6 mt-6 w-full flex flex-col md:mt-3  ">
     
         <div className="flex items-center gap-2 text-2xl font-medium font-serif mb-6 ">
        <Link
          to="/dashboard/staff"
          className="text-2xl font-medium font-serif hover:text-red-500 underline"
        >
          Staff Update 
        </Link>
        <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
        <span className="text-gray-600 font-serif">
        {currentStaff?.name || "None"}
        </span>
      </div>
      

      <form
        onSubmit={handleSubmit( handleUpdateStaff)}
        className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 md:p-10 w-full grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-6 pl-10"
      >
        {/* left Column */}
        <div className="flex flex-col gap-6 pl-6">
          {/* Image Upload */}
          <div className="flex flex-col items-center justify-center bg-gray-300 rounded-xl lg:w-[300px] h-32 w-[160px] sm:h-48 md:h-52 md:w-[250px] lg:h-[150px]">
            <span className="text-black text-sm sm:text-base font-serif">
              Please Select an Image
            </span>
            <input type="file" className="hidden" {...register("image")} />
          </div>

          {/* Name */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 ">
            <label className="w-full sm:w-32 text-gray-700 font-serif">
              Name
            </label>
            <input
              type="text"
              {...register("name", { required: "Name is required" })}
              defaultValue={currentStaff?.name}
              placeholder="Please Enter a Name"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div>

              {/*Father Name */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 ">
            <label className="w-full sm:w-32 text-gray-700 font-serif">
              Father Name
            </label>
            <input
              type="text"
              {...register("fatherName", { required: " Father Name is required" })}
              defaultValue={currentStaff?.fatherName}
              placeholder="Please Enter a  Father Name"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div>
          {/* Email */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 font-serif">
            <label className="w-full sm:w-32 text-gray-700">Email</label>
            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              defaultValue={currentStaff?.email}
              placeholder="Please Enter an Email"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div>

            {/*PassWord */}
          {/* <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 ">
            <label className="w-full sm:w-32 text-gray-700 font-serif">
              Password
            </label>
            <input
              type="text"
              {...register("password", { required: " Password is required" })}
              defaultValue={currentStaff?.password}
              placeholder="Please Enter a  Password"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div> */}

               {/*Phone Number */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 ">
            <label className="w-full sm:w-32 text-gray-700 font-serif">
              Phone Number
            </label>
            <input
              type="tel"
              {...register("phoneNumber", { required: " PhoneNumber is required" })}
              defaultValue={currentStaff?.phoneNumber}
              placeholder="Please Enter a  PhoneNumber"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div>

      
          
        </div>

        {/* Right Column */}

        <div className="flex flex-col gap-2 sm:gap-6">
          {/* Address */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-32 text-gray-700 font-serif">
              Address
            </label>
            <textarea
              type="text"
              {...register("address", { required: "Address is required" })}
              defaultValue={currentStaff?.address}
              placeholder="Please Enter a address"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2  shadow-sm focus:ring-2 focus:ring-red-300"
            />
            {errors.address && (
              <span className="text-red-500 text-xs mt-1 sm:mt-0">
                {errors.address.message}
              </span>
            )}
          </div>
          {/* Date of Birth */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 lg:gap-8 xl:gap-14 sm:gap-4">
            <label className="text-base text-gray-700 font-serif">
              Date of Birth
            </label>
            <div className="relative w-48 ">
              <Controller
                name="birthDate"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    placeholderText="Select Date"
                    selected={field.value}
                    onChange={(date) => field.onChange(date)}
                    defaultValue={currentStaff?.birthDate}
                    dateFormat="MM/dd/yyyy"
                    className=" border lg:w-[210px] md:w-[180px] w-[200px] xl:w-[240px] rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                  />
                )}
              />
              {/* Calendar Icon */}
              <FaRegCalendarAlt className="absolute right-0 md:right-3 xl:right-0 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>

          {/* Position*/}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full  sm:w-32 text-gray-700 font-serif">
              Position
            </label>
            <input
              type="text"
              {...register("position")}
              defaultValue={currentStaff?.position}
              placeholder="Please Enter a position"
              className="w-[200px] border lg:w-[242px] md:w-[180px]  rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div>
          {/* role */}
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-32 text-gray-700 font-serif">
              Role
            </label>
            <select
              {...register("role", { required: "Role is required" })}
             
              className="w-[200px] border lg:w-[242px] md:w-[180px] rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
             defaultValue={currentStaff?.role}
            > 
              <option value="SUPER_ADMIN">Super Admin</option>
              <option value="ADMIN">Admin</option>
              <option value="MANAGER">Manager</option>
              <option value="STAFF">Staff</option>
            </select>
          </div>

               {/* NRC */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 font-serif">
            <label className="w-full sm:w-32 text-gray-700">NRC</label>
            <input
              type="text"
              {...register("nrc")}
                defaultValue={currentStaff?.nrc}
              placeholder="Please Enter nrc"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div>

         
          {/* Joined Date */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 font-serif">
            <label className="w-full  sm:w-32 text-gray-700">
              Joined Date
            </label>
            <div className="relative w-48 ">
              <Controller
                name="joinDate"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    placeholderText="Select Date"
                    selected={field.value}
                    onChange={(date) => field.onChange(date)}
                    dateFormat="MM/dd/yyyy"
                    className=" border lg:w-[210px] md:w-[180px] w-[200px] xl:w-[240px] rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                  />
                )}
              />
              {/* Calendar Icon */}
              <FaRegCalendarAlt className="absolute right-0 md:right-3 xl:right-0 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>

          
               {/* Notes*/}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 font-serif">
            <label className="w-full sm:w-32 text-gray-700">Notes</label>
            <input
              type="text"
              {...register("notes")}
                defaultValue={currentStaff?.notes}
              placeholder="Please Enter Notes"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div>

           {/* Confirm Button */}
          <div className="flex justify-center  gap-4 mt-4 font-serif">
            <button
                type="button" 
              className="w-[100px] border rounded-md px-6 py-2 text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] cursor-pointer"
            //   onClick={() => setActiveTab("staff")}
             onClick={() => navigate("/dashboard/staff")}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-[100px] border  inline-flex justify-center items-center text-center rounded-md px-3 py-2 text-white bg-[#C39596] focus:ring-red-700 focus:border-red-500"
            >
             Update  {isSubmitting && <FaSpinner className="animate-spin ml-2  size-6"/>}
            </button>
          </div>
        </div>
          
      </form>
    </div>
  )
}

export default StaffEdit