import { Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaRegCalendarAlt, FaSpinner } from "react-icons/fa";
import { useCreateStaff } from "../hooks/useCreateStaff";
const NewCreateStaff = ({ setActiveTab }) => {
  const {
    register,
    handleNewStaff,
    isSubmitting,
    control,
    errors,
    handleSubmit,
  } = useCreateStaff(() => setActiveTab("staff"));
  //  const [activeTab, setActiveTab] = useState("");
  return (
    <div className="p-4 sm:p-4 md:p-6 lg:p-6 mt-6 w-full flex flex-col md:mt-3  xl:p-0">
      <form
        onSubmit={handleSubmit(handleNewStaff)}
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
            <div className="flex flex-col">
              <input
                type="text"
                {...register("name", { required: "Name is required" })}
                placeholder="Please Enter a Name"
                className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
              />
              {errors.name && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.name.message}
                </span>
              )}
            </div>
          </div>

          {/* Father Name*/}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 font-serif">
            <label className="w-full  sm:w-32 text-gray-700">Father Name</label>
            <div className="flex flex-col">
              <input
                type="text"
                {...register("fatherName", {
                  required: "Father Name is required",
                })}
                placeholder="Please Enter FatherName"
                className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
              />
              {errors.fatherName && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.fatherName.message}
                </span>
              )}
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 font-serif">
            <label className="w-full sm:w-32 text-gray-700">Email</label>

            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              placeholder="Please Enter an Email"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div>

          {/* Password*/}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 font-serif">
            <label className="w-full  sm:w-32 text-gray-700">Password</label>
            <div className="flex flex-col">
              <input
                type="text"
                {...register("password", { required: "Password is required" })}
                placeholder="Please Enter Password"
                className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
              />
              {errors.password && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.password.message}
                </span>
              )}
            </div>
          </div>

          {/* Phone Number*/}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 font-serif">
            <label className="w-full  sm:w-32 text-gray-700">
              Phone Number
            </label>
            <div className="flex flex-col">
              <input
                type="tel"
                {...register("phoneNumber", {
                  required: "phoneNumber is required",
                })}
                placeholder="Please Enter phoneNumber"
                className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
              />
              {errors.phoneNumber && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.phoneNumber.message}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right Column */}

        <div className="flex flex-col gap-2 sm:gap-6">
          {/* Address */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-32 text-gray-700 font-serif">
              Address
            </label>
            <div className="flex flex-col">
              <textarea
                type="text"
                {...register("address", { required: "Address is required" })}
                placeholder="Please Enter a address"
                className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2  shadow-sm focus:ring-2 focus:ring-red-300"
              />
              {errors.address && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.address.message}
                </span>
              )}
            </div>
          </div>
          {/* Date of Birth */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 lg:gap-8 xl:gap-14 sm:gap-4">
            <label className="text-base text-gray-700 font-serif">
              Date of Birth
            </label>
            <div className="flex flex-col">
              <div className="relative w-48 ">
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
                      className=" border lg:w-[210px] md:w-[180px] w-[200px] xl:w-[240px] rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                    />
                  )}
                />
                {/* Calendar Icon */}
                <FaRegCalendarAlt className="absolute right-0 md:right-3 xl:right-0 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>
              {errors.birthDate && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.birthDate.message}
                </span>
              )}
            </div>
          </div>

          {/* Position*/}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full  sm:w-32 text-gray-700 font-serif">
              Position
            </label>
            <div className="flex flex-col">
              <input
                type="text"
                {...register("position", { required: "Position is required" })}
                placeholder="Please Enter a position"
                className="w-[200px] border lg:w-[242px] md:w-[180px]  rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
              />
              {errors.position && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.position.message}
                </span>
              )}
            </div>
          </div>
          {/* role */}

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-32 text-gray-700 font-serif">
              Role
            </label>
            <div className="flex flex-col">
              <select
                {...register("role", { required: "Role is required" })}
                className="w-[200px] border lg:w-[242px] md:w-[180px] rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                defaultValue=""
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

          {/* NRC */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 font-serif">
            <label className="w-full sm:w-32 text-gray-700">NRC</label>
            <div className="flex flex-col">
              <input
                type="text"
                {...register("nrc", { required: "NRC is required" })}
                placeholder="Please Enter nrc"
                className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
              />
              {errors.nrc && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.nrc.message}
                </span>
              )}
            </div>
          </div>
          {/* Joined Date */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 font-serif">
            <label className="w-full  sm:w-32 text-gray-700">Joined Date</label>
            <div className="flex flex-col">
              <div className="relative w-48 ">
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
                      className=" border lg:w-[210px] md:w-[180px] w-[200px] xl:w-[240px] rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                    />
                  )}
                />
                {/* Calendar Icon */}
                <FaRegCalendarAlt className="absolute right-0 md:right-3 xl:right-0 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>
              {errors.joinDate && (
                <span className="text-red-500 text-xs mt-1 sm:mt-0">
                  {errors.joinDate.message}
                </span>
              )}
            </div>
          </div>

          {/* Note*/}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 font-serif">
            <label className="w-full  sm:w-32 text-gray-700">Note</label>

            <textarea
              type="text"
              {...register("notes", { required: "notes is required" })}
              placeholder="Please Enter a address"
              className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2  shadow-sm focus:ring-2 focus:ring-red-300"
            />
          </div>
          {/* Confirm Button */}
          <div className="flex justify-center  gap-4 mt-4 font-serif">
            <button
              type="button"
              className="w-[100px] border rounded-md px-6 py-2 text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] cursor-pointer"
              onClick={() => setActiveTab("staff")}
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
  );
};

export default NewCreateStaff;
