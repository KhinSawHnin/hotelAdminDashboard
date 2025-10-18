import React from 'react'
import { useGuestDetail } from '../hooks/useGuestsDetail'
import { Link } from 'react-router-dom';
import { MdKeyboardDoubleArrowRight } from 'react-icons/md';

const GuestDetail = () => {

  const {currentGuest}=useGuestDetail();
  
  return (
 
 <div className="p-6 w-full">
  {/* Header */}
  <div className="flex items-center gap-2 text-2xl font-medium font-serif mb-6">
    <Link
      to="/dashboard/guests"
      className="text-2xl font-medium font-serif hover:text-red-500 underline"
    >
      Guest Overview
    </Link>
    <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
    <span className="text-gray-600 font-serif">
     {currentGuest?.name || "None"}
    </span>
  </div>

  {/* Main Card */}
  <div className="space-y-4 bg-white shadow-2xl py-5 rounded-lg">
    <div className="flex justify-between mb-6">
      {/* Left Column */}
      <div className="w-1/2 px-6">
        <h2 className="text-base font-serif text-red-600 border-l-4 border-red-400 pl-2 mb-4">
          Guest Properties
        </h2>

        <div className="space-y-4">
          {[
            { label: "Name", value: currentGuest?.name || "None" },
            { label: "Email", value: currentGuest?.email || "None" },
            { label: "Phone", value: currentGuest?.phone || "None" },
            {
              label: "Passport",
              value: currentGuest?.passport || "None"
              // color: "text-red-500",
            },
            { label: "NRC", value: currentGuest?.nrc || "None" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center py-3  border-gray-100 last:border-0"
            >
              <span className="text-gray-700 font-medium font-serif">
                {item.label}
              </span>
              <span
                className={`text-black text-base font-serif ${item.color || ""}`}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column */}
      <div className="w-1/2 px-6">
        <h2 className="text-base font-serif text-red-600 border-l-4 border-red-400 pl-2 mb-4">
         Guest Properties
        </h2>

        <div className="space-y-4">
          {[
            { label: "Date Of Birth", value: currentGuest?.birthDate || "None" },
            { label: "Occupation", value: currentGuest?.occupation || "None" },
            {
              label: "Marital Status",
              value: currentGuest?.maritalStatus || "None",
            },
            { label: "Address", value: currentGuest?.address || "None" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center py-3  border-gray-100 last:border-0"
            >
              <span className="text-gray-700 font-medium font-serif">
                {item.label}
              </span>
              <span className="text-black text-base font-serif">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
</div>


  )
}

export default GuestDetail

  // <div className="p-6 w-full ">
  //     <div className="flex items-center gap-2 text-2xl font-medium font-serif mb-6 ">
  //       <Link
  //         to="/dashboard/guests"
  //         className="text-2xl font-medium font-serif hover:text-red-500 "
  //       >
  //         Guest Overview
  //       </Link>
  //       <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
  //       <span className="text-black font-serif">
  //         Guest Name:{currentGuest?.name || "None"}
  //       </span>
  //     </div>
  //     <div className="space-y-4 bg-white shadow-2xl py-5  rounded-lg ">
  //       {/* Top Info Section */}
  //       <div className="flex justify-between mb-6">
  //         {/* Guest Properties */}
  //         <div className="w-1/2 px-6">
  //           <h2 className="text-base font-serif  text-red-600 border-l-4 border-red-400 pl-2 mb-4">
  //             Guest Properties
  //           </h2>
  //           <div>
  //             <div className="space-y-4">
  //               <div className="flex justify-between py-2">
  //                 <span className="text-gray-700 font-medium font-serif">
  //                   Name
  //                 </span>
  //                 <span className="text-black text-lg font-serif">
  //                   {currentGuest?.name || "None"}
  //                 </span>
  //               </div>

  //               <div className="flex justify-between py-2">
  //                 <span className="text-gray-700 font-medium font-serif">
  //                   Email
  //                 </span>
  //                 <span className="text-black text-lg font-serif">
  //                   {currentGuest?.email || "None"}
  //                 </span>
  //               </div>

  //               <div className="flex justify-between py-2">
  //                 <span className="text-gray-700 font-medium font-serif">
  //                   Phone
  //                 </span>
  //                 <span className="text-black text-lg font-serif">
  //                   {currentGuest?.phone || "None"}
  //                 </span>
  //               </div>

  //               <div className="flex justify-between py-2">
  //                 <span className="text-gray-700 font-medium font-serif">
  //                   Passport
  //                 </span>
  //                 <span className="text-black font-medium font-serif">
  //                   {currentGuest?.passport || "None"}
  //                 </span>
  //               </div>
  //               <div className="flex justify-between py-2">
  //                 <span className="text-gray-700 font-medium font-serif">
  //                   NRC
  //                 </span>
  //                 <span className="text-black text-lg font-serif">
  //                   {currentGuest?.nrc || "None"}
  //                 </span>
  //               </div>
  //             </div>
  //           </div>
  //         </div>

  //         <div className="w-1/2 px-6">
  //           <h2 className="text-base font-serif  text-red-600 border-l-4 border-red-400 pl-2 mb-4">
  //             Guest Properties
  //           </h2>
  //           <div>
  //             <div className="space-y-4">
  //               <div className="flex justify-between py-2">
  //                 <span className="text-gray-700 font-medium font-serif">
  //                   Date Of Birth
  //                 </span>
  //                 <span className="text-black text-lg font-serif">
  //                   {currentGuest?.birthDate || "None"}
  //                 </span>
  //               </div>

  //               <div className="flex justify-between py-2">
  //                 <span className="text-gray-700 font-medium font-serif">
  //                   Occupation
  //                 </span>
  //                 <span className="text-black text-lg font-serif">
  //                   {currentGuest?.occupation || "None"}
  //                 </span>
  //               </div>

  //               <div className="flex justify-between py-2">
  //                 <span className="text-gray-700 font-medium font-serif">
  //                 Marital Status
  //                 </span>
  //                 <span className="text-black text-lg font-serif">
  //                   {currentGuest?.maritalStatus|| "None"}
  //                 </span>
  //               </div>
  //               <div className="flex justify-between py-2">
  //                 <span className="text-gray-700 font-medium font-serif">
  //                   Address
  //                 </span>
  //                 <span className="text-black text-lg font-serif">
  //                   {currentGuest?.address || "None"}
  //                 </span>
  //               </div>
               
               
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   </div>