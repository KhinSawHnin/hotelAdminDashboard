
import {  FaSearch } from "react-icons/fa";


const ReservationRecordList = () => {
 
  return (
    <div className="flex justify-between items-start mt-6 px-5 py-6 w-full">
      {/* Tabs */}
      <div className="flex gap-0">
        <h2 className="font-semibold  text-[#C51114BD] text-xl">
          Reservation Records
        </h2>
      </div>

      <div className="flex justify-between items-start mb-4">
        <div /> {/* Placeholder for left side */}
        <div className="flex flex-col items-end gap-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search. . ."
              className="border-b w-[200px] px-3 py-1 focus:outline-none text-[#C51114BD] placeholder:text-[#C51114BD]"
            />
            <FaSearch className="absolute right-2 top-2 text-[#C51114BD] text-sm" />
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default ReservationRecordList;
