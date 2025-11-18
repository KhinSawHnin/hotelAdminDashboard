import React from 'react'
import useRefund from '../hooks/useRefund'
import NotFoundData from '../../common/components/NotFoundData';
import Pagination from '../../common/components/Pagination';
import { ImSpinner3 } from 'react-icons/im';
const Refund = () => {
  const {
    refund,
    loading,
    totalItems,
    totalPages,
    page,size,setPage
  }=useRefund();
 
  return (
   <>
         <h2 className="font-serif text-xl font-semibold text-[#C51114BD] p-5">
           Refund List
         </h2>
         <div className="overflow-x-auto shadow-md rounded p-4 bg-white my-4">
           <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
             <thead>
               <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 font-serif">
                 <th className="p-3 font-serif">No.</th>
                 <th className="p-3 font-serif">Refund Date</th>
                 <th className="p-3 font-serif">Refund Amount</th>
                 <th className="p-3 font-serif">Notes</th>
                
               </tr>
             </thead>
             <tbody>
               {loading ? (
                 <tr>
                   <td colSpan={8} className="py-6">
                     <div className="flex justify-center">
                       <ImSpinner3 className="size-12" />
                     </div>
                   </td>
                 </tr>
               ) : refund?.length > 0 ? (
                 <>
                 {refund?.map((re,i)=>(
                  <tr className="hover:bg-gray-100 h-[50px] text-black" key={i}>
                      <td className="p-4 font-serif">{size*page +i + 1}</td>
                      <td className="p-4 font-serif">{re.refundDate}</td>
                      <td className="p-4 font-serif">{re.amount}</td>
                      <td className="p-4 font-serif">{re.notes}</td>
                  </tr>
                 ))}
                 </>
               ):(
              <td colSpan={8} className="py-6">
                <div className="flex justify-center">
                  <NotFoundData />
                </div>
              </td>
            )}
               </tbody>
               </table>
               </div>
                <div className="mt-2">
        <Pagination
          currentPage={page} // 0-based page index
          totalPages={totalPages} // total page count
          size={size} // items per page
          totalItems={totalItems} // total count of items
          handlePageChange={setPage} // page click handler
        />
      </div>
               </>
  )
}

export default Refund