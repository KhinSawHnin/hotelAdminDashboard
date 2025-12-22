import { useForm } from "react-hook-form";
import { RxCross2 } from "react-icons/rx";

const ExtendHoursPopup = ({
  handleExtendHours,
  handleExtendHourCancel,

}) => {

      
    const { register, handleSubmit, formState: { errors } } = useForm({
  defaultValues: {
    hour: 1,   
    price: 1000, 
  },
});

  return (
    <>
      <div className="fixed inset-0 font-serif flex items-center justify-center bg-black/50 z-50">
        {/* Modal Box */}
        <div className="bg-white w-[450px] rounded-xl shadow-2xl overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="flex justify-between items-center px-4 py-3 border-b">
            <h1 className="font-semibold text-xl">Extend Hours</h1>
            <button onClick={handleExtendHourCancel}>
              <RxCross2 size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit(handleExtendHours)}>
            {/* Hours Selection */}
            <div className="flex justify-between items-center p-5">
              <label className="font-semibold">Hours</label>
              <div className="flex flex-col w-[200px]">
                <select
                  className="border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-[#C39596]"
                  {...register("hour", { required: "Please select hours" })}
                >
                  {[...Array(24)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} {i + 1 === 1 ? "hour" : "hours"}
                    </option>
                  ))}
                </select>
                {errors.hours && (
                  <span className="text-red-500 mt-1">
                    {errors.hours.message}
                  </span>
                )}
              </div>
            </div>

            {/* Price Input */}
            <div className="flex justify-between items-center p-5">
              <label className="font-semibold">Price ($)</label>
              <div className="flex flex-col w-[200px]">
                <input
                  type="number"
                  placeholder="Enter price"
                  className="border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-[#C39596]"
                  {...register("price", { required: "Price is required", valueAsNumber: true })}
                />
                {errors.price && (
                  <span className="text-red-500 mt-1">
                    {errors.price.message}
                  </span>
                )}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-4 px-5 py-5">
              <button
                type="button"
                onClick={handleExtendHourCancel}
                className="bg-white text-[#C39596] border px-5 py-2 rounded-lg font-semibold hover:bg-[#C39596] hover:text-white transition-all duration-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#C39596] text-white px-5 py-2 rounded-lg font-semibold shadow hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default ExtendHoursPopup;
