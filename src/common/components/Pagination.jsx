

import  { useState } from "react";
import {
  LuChevronLeft,
  LuChevronRight,
  LuChevronsLeft,
  LuChevronsRight,
} from "react-icons/lu";

const Pagination = ({
  currentPage = 0,      // 0-based
  totalPages = 1,       // total page count
  totalItems = 0,       // total item count
  handlePageChange,
 
}) => {
  

  return (
    <div className="flex justify-between items-center flex-wrap gap-4">
      <span className="text-sm text-stone-700 ">
      Showing <b>{totalItems}</b> entries
      </span>

      <div className="flex flex-wrap items-center gap-4">
        

        <span className="text-sm text-stone-700 ">
          Page <b>{currentPage + 1}</b> of <b>{totalPages}</b>
        </span>

        <div className="inline-flex">
          <button
            disabled={currentPage === 0}
            onClick={() => {
    console.log("Go to first page");
    handlePageChange(0);
  }}
            className="flex items-center justify-center size-10 border-y border-l border-stone-200 disabled:opacity-50 disabled:pointer-events-none"
          >
            <LuChevronsLeft />
          </button>
          <button
            disabled={currentPage === 0}
            onClick={() => handlePageChange(currentPage - 1)}
            className="flex items-center justify-center size-10 border-y border-stone-200 disabled:opacity-50 disabled:pointer-events-none"
          >
            <LuChevronLeft />
          </button>
          <button
            disabled={currentPage >= totalPages - 1}
            onClick={() => handlePageChange(currentPage + 1)}
            className="flex items-center justify-center size-10 border-y border-stone-200 disabled:opacity-50 disabled:pointer-events-none"
          >
            <LuChevronRight />
          </button>
          <button
            disabled={currentPage >= totalPages - 1}
            onClick={() => handlePageChange(totalPages - 1)}
            className="flex items-center justify-center size-10 border-y border-r border-stone-200 disabled:opacity-50 disabled:pointer-events-none"
          >
            <LuChevronsRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
