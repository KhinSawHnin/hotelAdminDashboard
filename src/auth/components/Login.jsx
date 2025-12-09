import React from "react";
import login_bg from "../../assets/login_bg.png";
import login_form from "../../assets/login_form.png";
import star from "../../assets/star.png";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../../stores/authSlice";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
import { FaSpinner } from "react-icons/fa6";
const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors ,isSubmitting},
  } = useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const onSubmit = async (data) => {
    try {
      await dispatch(login(data)).unwrap();
      navigate("/dashboard");
    } catch (err) {
      console.log("login error", err);
    }
  };
  return (
    <div className="relative h-screen w-full">
      <img
        src={login_bg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="relative flex items-center justify-center h-full">
        <div className="bg-white shadow-lg rounded-lg flex gap-6 p-6 sm:w-2/3 xs:w-3/4  md:w-2/3  w-3/4 max-w-4xl">
          <div className="w-1/2 md:hidden sm:hidden xs:hidden lg:block  ">
            <img src={login_form} alt="" />
          </div>
          <div className="lg:w-1/2 md:w-full sm:w-full xs:w-full font-serif">
            <h1 className="lg:text-xl md:text-2xl xs:text-base font-semibold text-center">
              Welcome To Chan Myae Guest House
            </h1>
            <div className="flex gap-4 pt-2 justify-center items-center pb-5">
              <hr className="w-1/2 text-red-600 border-2" />
              <img src={star} alt="" className="w-16" />
              <hr className="w-1/2 text-red-600 border-2" />
            </div>
            <form action="" onSubmit={handleSubmit(onSubmit)} className="py-5">
              <div className="flex justify-between items-center px-5 xs:px-0 lg:px-5">
                <label
                  htmlFor=""
                  className="text-red-700 font-semibold text-lg xs:text-base w-1/2"
                >
                  Email
                </label>
                <div className="">
                  <input
                    type="text"
                    {...register("email", { required: "Email is required." })}
                    className="bg-white border-2 px-3 py-1 rounded-lg border-red-300 w-full"
                    placeholder="Please Enter"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex justify-between items-center px-5 xs:px-0 lg:px-5 py-5">
                <label
                  htmlFor=""
                  className="text-red-700 font-semibold text-lg xs:text-base w-1/2"
                >
                  Password
                </label>
                <div className="">
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    {...register("password", {
                      required: "Password is required.",
                    })}
                    className={` bg-white border-2 px-3 py-1  rounded-lg 
                     border-red-300 w-full
                     focus:outline-none`}
                    placeholder="Please Enter"
                  />

                  <div
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </div>
                </div>
                 {errors.password && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.password.message}
                    </p>
                    )}
                    </div>
              </div>
                    
              <div className="flex w-1/2 ml-auto ">
              
                <button
                  type="submit"
                  className="bg-red-700  inline-flex items-center text-white px-6 py-1.5 rounded-md shadow-md"
                >
                  Login {isSubmitting && <FaSpinner className="animate-spin ml-2"/>}
                </button>
               
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;