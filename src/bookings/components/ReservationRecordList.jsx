import { FaSearch } from "react-icons/fa";
import { useReservationList } from "../hooks/useReservationList";
import { BiX } from "react-icons/bi";

const ReservationRecordList = () => {
  const { handleInputChange, clearSearchInput, params, searchRef } =
    useReservationList();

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
              onChange={handleInputChange}
              ref={searchRef}
              type="text"
              placeholder="Search. . ."
              className="border-b w-[200px] px-3 py-1 focus:outline-none text-[#C51114BD] placeholder:text-[#C51114BD]"
            />
            {params.get("query") ? (
              <span
                onClick={clearSearchInput}
                className="absolute right-1 top-1 cursor-pointer"
              >
                <BiX className="size-5 text-red-500 dark:text-stone-400" />
              </span>
            ) : (
              <FaSearch className="absolute right-2 top-2 text-[#C51114BD] text-sm" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationRecordList;
