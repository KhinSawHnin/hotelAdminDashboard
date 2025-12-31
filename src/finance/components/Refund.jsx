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
   <div className='px-8'>
         <h2 className=" text-xl font-semibold text-[#C51114BD] py-5">
           Refund List
         </h2>
         <div className="overflow-x-auto shadow-md rounded max-w-full p-4 bg-white my-4">
           <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
             <thead>
               <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 ">
                 <th className="p-3 ">No.</th>
                 <th className="p-3 ">Refund Date</th>
                 <th className="p-3 ">Refund Amount</th>
                 <th className="p-3 ">Notes</th>
                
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
                      <td className="p-4 ">{size*page +i + 1}</td>
                      <td className="p-4 ">{re.refundDate}</td>
                      <td className="p-4 ">{re.amount}</td>
                      <td className="p-4 ">{re.notes}</td>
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
               </div>
  )
}

export default Refund