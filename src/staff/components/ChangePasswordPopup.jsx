import React from "react";
import { FaEye, FaEyeSlash, FaSpinner } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";

const ChangePasswordPopup = ({
  handleChangePasswordCancel,
  register,
  isSubmitting,
  errors,
  handleSubmit,
  handleChangePassword,
  toggleShowPassword,
  toggleShowNewPassword,
  toggleShowConfirmPassword,
  showNewPassword,
  showConfirmPassword,
  showPassword,
  
}) => {
  return (
    <>
      <div className="fixed inset-0  flex items-center justify-center bg-black/50 z-50">
        {/* Modal Box */}
        <div className="bg-white w-[450px] rounded-xl shadow-2xl overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="flex justify-between items-center px-4 py-3 border-b">
            <h1 className="font-semibold text-xl text-gray-600">Change Password</h1>
            <button
              onClick={handleChangePasswordCancel}
              className="cursor-pointer"
            >
              <RxCross2 size={24} className="text-gray-500 hover:text-red-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit(handleChangePassword)}>
            {/* Hours Selection */}

            <div className="flex justify-between items-center p-5">
              
                
              <label className="font-semibold text-gray-700">Old Password</label>
              <div className="relative">
              <input
                  type={showPassword ? "text" : "password"}
                {...register("oldPassword", {
                  required: "old password is required",
                })}
                className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                placeholder="old password"
              />
              <div
           className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-800 cursor-pointer"
              onClick={toggleShowPassword}
                               >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
               </div>
               </div>
                {errors.oldPassword && (
                <p className="text-red-500 text-sm mt-1">
                 {errors.oldPassword.message}
                  </p>
                )}
            
            </div>

            <div className="flex justify-between items-center p-5">
              <label className="font-semibold text-gray-800">New Password</label>
             
               <div className="relative">
              <input
                  type={showNewPassword ? "text" : "password"}
                {...register("newPassword", {
                  required: "new password  is required",
                })}
                className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                placeholder="new password "
              />
              <div
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"
              onClick={toggleShowNewPassword}
                               >
              {showNewPassword ? <FaEyeSlash /> : <FaEye />}
               </div>
               </div>
                {errors.newPassword && (
                <p className="text-red-500 text-sm mt-1">
                 {errors.newPassword.message}
                  </p>
                )}
                </div>
        

            <div className="flex justify-between items-center p-5">
              <label className="font-semibold text-gray-800">Confirm Password</label>
           
               <div className="relative">
              <input
                  type={showConfirmPassword ? "text" : "password"}
                {...register("confirmPassword", {
                  required: "confirm Password  is required",
                })}
                className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300"
                placeholder="confirm Password "
              />
              <div
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"
              onClick={toggleShowConfirmPassword}
                               >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
               </div>
               </div>
                {errors.newPassword && (
                <p className="text-red-500 text-sm mt-1 flex">
                 {errors.newPassword.message}
                  </p>
                )}
            </div>

            {/* Confirm Button */}
            <div className="flex justify-end gap-4 px-5 py-5">
              <button
                type="button"
                onClick={handleChangePasswordCancel}
                className="px-4 py-2 border text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] cursor-pointer rounded-lg hover:bg-[#C39596] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 inline-flex items-center border text-white bg-[var(--color-regal-pink)] focus:ring-red-700 focus:border-red-500 rounded-lg hover:bg-red-700"
              >
                Change Password{isSubmitting && <FaSpinner className="animate-spin ml-2"/>}
              </button>
            </div>

            {/* Buttons */}
          </form>
        </div>
      </div>
    </>
  );
};

export default ChangePasswordPopup;
