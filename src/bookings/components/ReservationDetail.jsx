// import React, { useEffect } from "react";
// import { useReservationDetail } from "../hooks/useReservationDetail";
// import { Link } from "react-router-dom";
// import {
//   MdKeyboardDoubleArrowRight,
//   MdOutlineCurrencyExchange,
//   MdOutlinePriceChange,
// } from "react-icons/md";
// import { formatCreatedAt } from "../../utils/date";
// import { useCheckoutRoomChange } from "../hooks/useCheckoutRoomChange";
// import { useCreateReservation } from "../hooks/useCreateReservation";
// import RefundPopup from "../../finance/components/RefundPopup";
// // import { fetchRoomName } from "../../stores/roomSlice";
// import CheckoutPopup from "./CheckoutPopup";
// import ExtendHoursPopup from "./ExtendHoursPopup";
// import ExtendDaysPopup from "./ExtendDaysPopup";
// import { PiHandDeposit } from "react-icons/pi";
// import {
//   HiOutlineArrowsRightLeft,
//   HiOutlineCalendarDays,
//   HiOutlineClock,
//   HiOutlineCreditCard,
//   HiOutlineXMark,
// } from "react-icons/hi2";
// import CancelReservationPopup from "./CancelReservationPopup";
// import ChangeRoomPopup from "./ChangeRoomPopup";

// import { IoPeopleCircle } from "react-icons/io5";
// import { IoMdPersonAdd } from "react-icons/io";
// import UpdateLongStayPricePopup from "./UpdateLongStayPricePopup";
// import UpdateNoGuestPopup from "./UpdateNoGuestPopup";
// import UpdateContactPopup from "./UpdateContactPopup";
// import { GiCardExchange } from "react-icons/gi";
// import UpdateDepositPopup from "./UpdateDepositPopup";
// import { FaCalendarCheck, FaCalendarTimes } from "react-icons/fa";

// const ReservationDetail = () => {
//   const {
//     currentReservation,
//     showSelect,
//     selectedRoom,
//     setSelectedRoom,
//     cancelButton,
//     hideActionButtons,
//     handleLongStayPrice,
//     handleLongStayPopup,
//     handleLongStayCancel,
//     updateLongStayPopup,
//     handleNoGuestPopup,
//     handleNoGuestCancel,
//     updateNoGuestPopup,
//     handleNoGuestChange,
//     fields,
//     append,
//     remove,
//     register,
//     handleSubmit,
//     handleUpdateContacts,
//     updateAddContactsPopup,
//     handleAddContactsPopup,
//     handleAddContactsCancel,
//     handleDepositCancel,
//     updateDepositPopup,
//     handleUpdateDeposit,
//     handleDepositPopup,
//   } = useReservationDetail();

//   const {
//     onCheckout,
//     handleChangeRoom,
//     checkoutPopup,
//     handleCheckoutPopup,
//     handleCheckoutCancel,
//     extendHourPopup,
//     handleExtendHours,
//     handleExtendHourPopup,
//     handleExtendHourCancel,
//     handleExtendDays,
//     extendDayPopup,
//     handleExtendDatePopup,
//     handleExtendDateCancel,
//     handleCancel,
//     cancelPopup,
//     handleCancelPopup,
//     handleReservationCancel,
//     isCancel,
//     changeRoomPopup,
//     handleChangeRoomPopup,
//     handleChangeRoomCancel,
//   } = useCheckoutRoomChange();
//   const {
//     activeRoomList,
//     watch,
//     setValue,
//     open,
//     setOpen,

//     authData,
//   } = useCreateReservation();

//   const roomId = Number(watch("roomId"));
//   useEffect(() => {
//     setSelectedRoom(roomId);
//   }, [roomId]);
//   // console.log("currentReservation is:", currentReservation);

//   useEffect(() => {
//     if (currentReservation?.roomDetails?.no) {
//       setValue("roomId", Number(currentReservation.roomDetails.no));
//     }
//   }, [currentReservation, setValue]);

//   // useEffect(() => {
//   //   if (showSelect && currentReservation?.stayType) {
//   //     dispatch(fetchRoomName(currentReservation.stayType));
//   //   }
//   // }, [showSelect]);

//   // console.log("currentReservation is", currentReservation);

//   return (
//     <div className="p-6 w-full">
//       {/* Header */}
//       <div className="flex items-center gap-2 text-2xl font-medium  mb-6">
//         <Link
//           to="/dashboard/reservation"
//           className="text-2xl font-medium  hover:text-red-500 underline"
//         >
//           Reservation Overview
//         </Link>
//         <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
//         <h1 className="text-2xl font-medium  text-gray-700">
//           Reservation Details
//         </h1>
//         <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
//         <span className="text-gray-600 ">
//           {currentReservation?.guestDetails?.name || "None"}
//         </span>
//       </div>

//       {authData?.response?.role !== "STAFF" && !hideActionButtons && (
//         <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-end mb-6">
//           {/* SECTION: Extend Hours + Cancel */}
//           {currentReservation?.stayType === "SECTION" && (
//             <>
//               {/* Extend Hours Button */}
//               {/* <button
//                 onClick={handleExtendHourPopup}
//                 className="group flex items-center gap-2 px-3 py-1.5 text-sm font-bold cursor-pointer
//                     text-red-600 rounded-lg transition-all duration-200 ease-in-out hover:text-[#C39596]"
//               >
//                 <HiOutlineClock className="w-5 h-5 transition-transform duration-200 group-hover:rotate-12" />
//                 Extend Hours
//               </button>
//               {extendHourPopup.isOpen && (
//                 <ExtendHoursPopup
//                   handleExtendHours={handleExtendHours}
//                   handleExtendHourCancel={handleExtendHourCancel}
//                 />
//               )} */}

//               {cancelButton && (
//                 <>
//                   <button
//                     onClick={handleCancelPopup}
//                     className="group flex items-center gap-2 px-3 py-1.5 text-sm font-bold
//                   text-red-600 rounded-lg transition-all hover:text-[#C39596]"
//                   >
//                     <HiOutlineXMark className="size-5 group-hover:rotate-90" />
//                     Cancel
//                   </button>

//                   {cancelPopup.isOpen && (
//                     <CancelReservationPopup
//                       handleCancel={() => handleCancel(currentReservation.id)}
//                       handleReservationCancel={handleReservationCancel}
//                       isCancel={isCancel}
//                     />
//                   )}
//                 </>
//               )}
//             </>
//           )}

//           {/* NORMAL or LONG: Extend Days + Cancel */}

//           {currentReservation?.stayType === "NORMAL" && (
//             <>
//               {/* Extend Days Button */}
//               {/* <button
//                 onClick={handleExtendDatePopup}
//                 className="group flex items-center gap-2 px-3 py-1.5 text-sm font-bold cursor-pointer
//            text-red-600 rounded-lg transition-all duration-200 ease-in-out hover:text-[#C39596]"
//               >
//                 <HiOutlineCalendarDays className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
//                 Extend Days
//               </button>
//               {extendDayPopup.isOpen && (
//                 <ExtendDaysPopup
//                   handleExtendDays={handleExtendDays}
//                   handleExtendDateCancel={handleExtendDateCancel}
//                 />
//               )} */}

//                {authData?.response?.role !== "STAFF" && !hideActionButtons && (
//                 <>
//                   <button
//                     onClick={handleCheckoutPopup}
//                     className="group flex items-center gap-2 px-4 py-2 text-sm font-bold text-red-600  hover:text-[#C39596]
//                          rounded-lg transition-all duration-200 ease-in-out   cursor-pointer"
//                   >
//                     <FaCalendarCheck className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
//                     CheckIn
//                   </button>
//                   {checkoutPopup.isOpen && (
//                     <CheckoutPopup
//                       handleCheckout={() => {
//                         onCheckout();
//                         // console.log("Button clicked, checkoutData:", checkoutData);
//                       }}
//                       handleCheckoutCancel={handleCheckoutCancel}
//                     />
//                   )}
//                 </>
//               )}
//                  {authData?.response?.role !== "STAFF" && !hideActionButtons && (
//                 <>
//                   <button
//                     onClick={handleCheckoutPopup}
//                     className="group flex items-center gap-2 px-4 py-2 text-sm font-bold text-red-600  hover:text-[#C39596]
//                          rounded-lg transition-all duration-200 ease-in-out   cursor-pointer"
//                   >
//                     <FaCalendarTimes className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
//                     Checkout
//                   </button>
//                   {checkoutPopup.isOpen && (
//                     <CheckoutPopup
//                       handleCheckout={() => {
//                         onCheckout();
//                         // console.log("Button clicked, checkoutData:", checkoutData);
//                       }}
//                       handleCheckoutCancel={handleCheckoutCancel}
//                     />
//                   )}
//                 </>
//               )}

//               {/* Cancel Button */}
//               {cancelButton && (
//                 <button
//                   onClick={handleCancelPopup}
//                   className="group flex items-center gap-2 px-3 py-1.5 text-sm font-bold cursor-pointer
//                 text-red-600 rounded-lg transition-all duration-200 ease-in-out hover:text-[#C39596]"
//                 >
//                   <HiOutlineXMark className="size-5 transition-transform duration-200 group-hover:rotate-90 " />
//                   Cancel
//                 </button>
//               )}
//               {cancelPopup.isOpen && (
//                 <CancelReservationPopup
//                   handleCancel={() => handleCancel(currentReservation.id)}
//                   handleReservationCancel={handleReservationCancel}
//                   isCancel={isCancel}
//                 />
//               )}
//             </>
//           )}
//         </div>
//       )}

//       {open && (
//         <RefundPopup
//           setOpen={setOpen}
//           deposit={currentReservation?.deposit}
//           depositId={currentReservation?.id}
//         />
//       )}

//       {/*  Popup Modal for Change Room  */}

//       {/* Main Card */}
//       <div className="space-y-4 bg-white shadow-2xl py-5 rounded-lg ">
//         <div className="flex justify-between mb-6 divide-x divide-gray-600">
//           {/* Left Column */}
//           <div className="w-1/2 px-6">
//             <div className="flex  justify-between gap-3 items-center">
//               <h2 className="text-base  text-red-600 border-l-4 border-red-400 pl-2 mb-4">
//                 Reservation Properties
//               </h2>

//             </div>

//             <div className="space-y-4">
//               {[
//                 {
//                   label: "Stay Type",
//                   value: currentReservation?.stayType || "None",
//                   highlightColor: true,
//                 },
//                 {
//                   label: "No Of Guests",
//                   value: currentReservation?.noOfGuests || "None",
//                   hasButton: true,
//                 },
//                 {
//                   label: "Days Of Stay",
//                   value: currentReservation?.daysOfStay || "None",
//                 },
//                 {
//                   label: "CheckIn Time",
//                   value:
//                     formatCreatedAt(currentReservation?.checkInTime) || "None",
//                 },
//                 {
//                   label: "CheckOut Time",
//                   value: currentReservation?.checkOutTime
//                     ? formatCreatedAt(currentReservation?.checkOutTime)
//                     : "None",
//                 },

//                 {
//                   label: "Registered Staff",
//                   value: currentReservation?.registeredStaff || "None",
//                 },
//               ].map((item, idx) => {
//                 // color logic mapping
//                 const colorClass =
//                   {
//                     NORMAL: "text-sky-500 ",
//                     LONG: "text-yellow-600 ",
//                   }[item.value] ||
//                   (item.highlight ? "text-red-600 font-bold" : "text-black");

//                 const bgClass = item.highlight
//                   ? "bg-red-50"
//                   : idx >= 6
//                   ? "bg-gray-50"
//                   : "";

//                 return (
//                   <div
//                     key={idx}
//                     className={`flex justify-between items-center py-2 px-3 rounded-md transition-colors ${bgClass}`}
//                   >
//                     <>
//                       <div className="flex items-center gap-2">
//                         <span className="text-gray-700 font-medium ">
//                           {item.label}
//                         </span>
//                         {/* <>
//                           {item.hasButton && (
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleNoGuestPopup(currentReservation.id)
//                               }
//                               className="group flex items-center gap-2 px-3 py-1 text-sm font-bold text-red-600  hover:text-[#C39596] rounded-lg transition-all duration-200 ease-in-out cursor-pointer"
//                             >
//                               <IoPeopleCircle className="size-6 transition-transform duration-300 group-hover:rotate-90" />

//                             </button>
//                           )}
//                           {updateNoGuestPopup.isOpen && (
//                             <UpdateNoGuestPopup
//                               handleNoGuestCancel={handleNoGuestCancel}
//                               handleNoGuestChange={handleNoGuestChange}
//                               currentReservation={currentReservation}
//                             />
//                           )}
//                         </> */}
//                       </div>
//                     </>
//                     <span className={`text-base  ${colorClass}`}>
//                       {item.value}
//                     </span>
//                   </div>
//                 );
//               })}
//             </div>

//             <div className="space-y-2 mt-4">
//               <div className="flex items-center gap-2">
//                 <h2 className="text-base  text-red-600 border-l-4 border-red-400 pl-2 mb-4">
//                   Contacts List
//                 </h2>
//                 {/* <>
//                   <button
//                     type="button"
//                     onClick={() =>
//                       handleAddContactsPopup(currentReservation.id)
//                     }
//                     className="group flex items-center gap-2 px-3 py-1 mb-4 text-sm font-bold text-red-600  hover:text-[#C39596] rounded-lg transition-all duration-200 ease-in-out cursor-pointer"
//                   >
//                     <IoMdPersonAdd className="size-6 transition-transform duration-300 group-hover:rotate-360" />

//                   </button>

//                   {updateAddContactsPopup.isOpen && (
//                     <UpdateContactPopup
//                       handleAddContactsCancel={handleAddContactsCancel}
//                       handleUpdateContacts={handleUpdateContacts}
//                       currentReservation={currentReservation}
//                       register={register}
//                       handleSubmit={handleSubmit}
//                       fields={fields}
//                       append={append}
//                       remove={remove}
//                     />
//                   )}
//                 </> */}
//               </div>

//               {currentReservation?.contacts?.length > 0 ? (
//                 currentReservation.contacts.map((contact, index) => (
//                   <div
//                     key={contact.id || index}
//                     className="py-2 px-3 rounded-md bg-gray-50"
//                   >
//                     <div className=" flex justify-between gap-5 items-center">
//                       <p className="text-gray-700 font-medium ">
//                         {contact.name}
//                       </p>
//                       <p className="text-gray-500 font-medium ">
//                         {contact.relation}
//                       </p>
//                       <p className="text-black font-bold text-sm">
//                         {contact.phone}
//                       </p>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <p className="text-gray-500 text-xl text-center py-4 ">
//                   No contacts available
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* Right Column */}
//           <div className="w-1/2 px-6">
//             <div className="flex  justify-between gap-3 items-center">
//               <h2 className="text-base  text-red-600 border-l-4 border-red-400 pl-2 mb-4">
//                 Room and Guest Properties
//               </h2>
//               {/* {authData?.response?.role !== "STAFF" && !hideActionButtons &&   (currentReservation?.stayType === "NORMAL" || currentReservation?.stayType === "LONG") && (
//                 <>
//                   {" "}
//                   <button
//                     onClick={() => handleChangeRoomPopup(currentReservation.id)}
//                     className="group flex items-center gap-2 px-4 py-2 text-sm font-bold text-red-600  hover:text-[#C39596]
//                          rounded-lg transition-all duration-200 ease-in-out   cursor-pointer"
//                   >
//                     <GiCardExchange className="w-5 h-5 transition-transform duration-300 group-hover:rotate-180" />
//                     Change Room
//                   </button>
//                   {changeRoomPopup.isOpen &&
//                     changeRoomPopup.popupData === currentReservation.id && (
//                       <ChangeRoomPopup
//                         activeRoomList={activeRoomList}
//                         handleChangeRoomCancel={handleChangeRoomCancel}
//                         handleChangeRoom={handleChangeRoom}
//                         selectedRoom={selectedRoom}
//                         currentReservation={currentReservation}
//                       />
//                     )}
//                 </>
//               )} */}
//             </div>

//             <div className="space-y-4">
//               {[
//                 {
//                   label: "Name",
//                   value: currentReservation?.guestDetails?.name || "None",
//                 },
//                 {
//                   label: "Room No",
//                   value: currentReservation?.roomDetails?.no || "None",
//                 },
//               ].map((item, idx) => {
//                 // color logic mapping
//                 const colorClass =
//                   {
//                     NORMAL: "text-sky-500 ",
//                     LONG: "text-yellow-600 ",
//                   }[item.value] ||
//                   (item.highlight ? "text-red-600 font-bold" : "text-black");

//                 const bgClass = item.highlight
//                   ? "bg-red-50"
//                   : idx >= 6
//                   ? "bg-gray-50"
//                   : "";

//                 return (
//                   <div
//                     key={idx}
//                     className={`flex justify-between items-center py-2 px-3 rounded-md transition-colors ${bgClass}`}
//                   >
//                     <span className="text-gray-700 font-medium ">
//                       {item.label}
//                     </span>
//                     <span className={`text-base  ${colorClass}`}>
//                       {item.value}
//                     </span>
//                   </div>
//                 );
//               })}
//             </div>

//             <div className="mt-5">
//               <div className="flex  justify-between gap-3 items-center">
//                 <h2 className="text-base  text-red-600 border-l-4 border-red-400 pl-2 mb-4">
//                   Payment
//                 </h2>
//               </div>

//               <div className="space-y-4">
//                 {[
//                   {
//                     label: "Price Per Night",
//                     value: currentReservation?.price || 0,
//                     highlight: true,
//                     color: "text-blue-600",
//                     showIf: currentReservation?.stayType === "LONG",
//                     hasButton: true,
//                   },
//                   {
//                     label: "Deposit ",
//                     value: `${currentReservation?.deposit || 0} MMK`,
//                     highlight: true,
//                     color: "text-[#C39596]",
//                     hasDepositButton: true,
//                   },
//                   {
//                     label: "Total Price",
//                     value: `${currentReservation?.totalPrice || 0} MMK`,
//                     highlight: true,
//                     color: "text-black",
//                   },

//                   {
//                     label: "Left Price",
//                     value: `${currentReservation?.leftPrice || 0} MMK`,
//                     highlight: true,
//                     color: "text-red-600",
//                   },
//                 ]
//                   .filter((item) =>
//                     item.showIf !== undefined ? item.showIf : true
//                   ) //for long stay show
//                   .map((item, idx) => {
//                     // color logic mapping
//                     const colorClass =
//                       item.highlight && item.color
//                         ? `${item.color} font-bold text-xl`
//                         : {
//                             NORMAL: "text-sky-500",
//                             LONG: "text-yellow-600",
//                           }[item.value] || "text-black";

//                     const bgClass = item.highlight
//                       ? "bg-red-10"
//                       : idx >= 6
//                       ? "bg-gray-50"
//                       : "";

//                     return (
//                       <div
//                         key={idx}
//                         className={`flex justify-between items-center py-2 px-3 rounded-md transition-colors ${bgClass}`}
//                       >
//                         <>
//                           <div className="flex items-center gap-2">
//                             <span className="text-gray-700 font-medium ">
//                               {item.label}
//                             </span>
//                             {/* <>
//                               {item.hasButton && (
//                                 <button
//                                   type="button"
//                                   onClick={() =>
//                                     handleLongStayPopup(currentReservation.id)
//                                   }
//                                   className="group flex items-center gap-2 px-3 py-1 text-sm font-bold text-red-600  hover:text-[#C39596] rounded-lg transition-all duration-200 ease-in-out cursor-pointer"
//                                 >
//                                   <MdOutlinePriceChange className="size-6 transition-transform duration-300 group-hover:rotate-90" />

//                                 </button>
//                               )}
//                               {updateLongStayPopup.isOpen && (
//                                 <UpdateLongStayPricePopup
//                                   handleLongStayCancel={handleLongStayCancel}
//                                   handleLongStayPrice={handleLongStayPrice}
//                                   currentReservation={currentReservation}
//                                 />
//                               )}
//                             </> */}
//                             {/* <>
//                               {item.hasDepositButton && (
//                                 <button
//                                   type="button"
//                                   onClick={() =>
//                                     handleDepositPopup(currentReservation.id)
//                                   }
//                                    className="group flex items-center gap-2 px-4 py-2 text-sm font-bold text-red-600  hover:text-[#C39596]
//                                rounded-lg transition-all duration-200 ease-in-out   cursor-pointer"
//                                 >
//                                   <MdOutlineCurrencyExchange className="size-5 transition-transform duration-300 group-hover:rotate-360" />
//                                 </button>
//                               )}

//                               {updateDepositPopup.isOpen && (
//                                 <UpdateDepositPopup
//                                   handleDepositCancel={handleDepositCancel}
//                                   currentReservation={currentReservation}
//                                   handleUpdateDeposit={handleUpdateDeposit}
//                                 />
//                               )}
//                             </> */}
//                           </div>
//                         </>

//                         <span className={`text-base ${colorClass}`}>
//                           {item.value}
//                         </span>
//                       </div>
//                     );
//                   })}
//               </div>
//             </div>
//             <div className="py-5">
//               <div className="flex  justify-between gap-3 items-center">
//                 <h2 className="text-base  text-red-600 border-l-4 border-red-400 pl-2 mb-4">
//                   Refund
//                 </h2>
//                 <div className="flex gap-4 items-center">
//                   {authData?.response?.role !== "STAFF" && (
//                     <button
//                       onClick={() => setOpen(true)}
//                       className="group flex items-center gap-2 px-3 py-1.5 cursor-pointer
//                     text-sm font-bold text-sky-600 rounded-lg transition-all duration-200 ease-in-out hover:text-regal-pink"
//                     >
//                       <PiHandDeposit className="w-5 h-5 transition-transform duration-200 group-hover:-rotate-12" />
//                       Deposit Refund
//                     </button>
//                   )}
//                   {/*{authData?.response?.role !== "STAFF" && (
//                   <button
//                     onClick={handlePaymentRefundPopup}
//                     className="group flex items-center gap-2 px-3 py-1.5 cursor-pointer
//                     text-sm font-bold text-orange-600 rounded-lg transition-all duration-200 ease-in-out hover:text-regal-pink"
//                   >
//                     <MdPayments  className="w-5 h-5 transition-transform duration-200 group-hover:-rotate-12" />
//                     Payment Refund
//                   </button>
//                   )}*/}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReservationDetail;
import React, { useEffect } from "react";
import { useReservationDetail } from "../hooks/useReservationDetail";
import { Link } from "react-router-dom";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import { formatMyanmarDateTime } from "../../utils/date";
import { useCheckoutRoomChange } from "../hooks/useCheckoutRoomChange";
import { useCreateReservation } from "../hooks/useCreateReservation";
import RefundPopup from "../../finance/components/RefundPopup";
import CheckoutPopup from "./CheckoutPopup";

import { PiHandDeposit } from "react-icons/pi";
import { HiOutlineXMark } from "react-icons/hi2";
import CancelReservationPopup from "./CancelReservationPopup";

import { FaCalendarCheck, FaCalendarTimes } from "react-icons/fa";
import { BiEdit } from "react-icons/bi";
import CheckInPopup from "./CheckInPopup";

const ReservationDetail = () => {
  const {
    currentReservation,
    setSelectedRoom,
    cancelButton,
    hideActionButtons,
  } = useReservationDetail();

  const {
    onCheckout,
    checkoutPopup,
    handleCheckoutPopup,
    handleCheckoutCancel,
    handleCancel,
    cancelPopup,
    handleCancelPopup,
    handleReservationCancel,
    handleCheckIn,
    handleCheckInPopup,
    checkInPopup,
    handleCheckInCancel,
    isCancel,
  } = useCheckoutRoomChange();
  const {
    watch,
    setValue,
    open,
    setOpen,

    authData,
  } = useCreateReservation();

  const roomId = Number(watch("roomId"));
  useEffect(() => {
    setSelectedRoom(roomId);
  }, [roomId]);

  useEffect(() => {
    if (currentReservation?.roomDetails?.no) {
      setValue("roomId", Number(currentReservation.roomDetails.no));
    }
  }, [currentReservation, setValue]);

  const status = currentReservation?.status;

  const canCheckIn = status === "BOOKING";
  const canCancel = status === "BOOKING";
  const canEdit = status === "BOOKING" || status === "CHECK_IN";
  const canCheckout = status === "CHECK_IN";
  const hideAllActions = status === "CHECKED_OUT";
  // console.log("currentReservation", currentReservation);

  return (
    <div className="p-6 w-full">
      {/* Header */}
      <div className="flex items-center gap-2 text-2xl font-medium  mb-6">
        <Link
          to="/dashboard/reservation"
          className="text-2xl font-medium  hover:text-red-500 underline"
        >
          Reservation Overview
        </Link>
        <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
        <h1 className="text-2xl font-medium  text-gray-700">
          Reservation Details
        </h1>
        <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
        <span className="text-gray-600 ">
          {currentReservation?.guestDetails?.name || "None"}
        </span>
      </div>

      {authData?.response?.role !== "STAFF" &&
        !hideActionButtons &&
        !hideAllActions && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-end mb-6">
            {/*  CHECK IN */}
            {canCheckIn && (
              <>
                <button
                  onClick={handleCheckInPopup}
                  className="group flex items-center gap-2 px-4 py-2 text-sm font-bold text-red-600 cursor-pointer"
                >
                  <FaCalendarCheck className="w-5 h-5" />
                  CheckIn
                </button>
                {checkInPopup.isOpen && (
                  <CheckInPopup
                    handleCheckIn={() => {
                      handleCheckIn(currentReservation.id);
                      console.log(
                        "Button clicked, checkoutData:",
                        currentReservation.id,
                      );
                    }}
                    handleCheckInCancel={handleCheckInCancel}
                  />
                )}
              </>
            )}

            {/* CHECK OUT */}
            {canCheckout && (
              <>
                <button
                  onClick={handleCheckoutPopup}
                  className="group flex items-center gap-2 px-4 py-2 text-sm font-bold text-red-600 cursor-pointer"
                >
                  <FaCalendarTimes className="w-5 h-5" />
                  Checkout
                </button>
                {checkoutPopup.isOpen && (
                  <CheckoutPopup
                    handleCheckout={() => {
                      onCheckout();
                      // console.log("Button clicked, checkoutData:", checkoutData);
                    }}
                    handleCheckoutCancel={handleCheckoutCancel}
                  />
                )}
              </>
            )}

            {/*  EDIT */}
            {canEdit && (
              <Link
                to={`/dashboard/reservation_edit/${currentReservation.id}`}
                className="group flex items-center gap-2 px-4 py-2 text-sm font-bold text-blue-600"
              >
                <BiEdit className="size-5 text-blue-600" />
                Edit
              </Link>
            )}

            {/*  CANCEL */}
            {canCancel && cancelButton && (
              <>
                <button
                  onClick={handleCancelPopup}
                  className="group flex items-center gap-2 px-3 py-1.5 text-sm font-bold text-red-600 cursor-pointer"
                >
                  <HiOutlineXMark className="size-5" />
                  Cancel
                </button>

                {cancelPopup.isOpen && (
                  <CancelReservationPopup
                    handleCancel={() => handleCancel(currentReservation.id)}
                    handleReservationCancel={handleReservationCancel}
                    isCancel={isCancel}
                  />
                )}
              </>
            )}
          </div>
        )}

      {open && (
        <RefundPopup
          setOpen={setOpen}
          deposit={currentReservation?.deposit}
          depositId={currentReservation?.id}
        />
      )}

      {/*  Popup Modal for Change Room  */}

      {/* Main Card */}
      <div className="space-y-4 bg-white shadow-2xl py-5 rounded-lg ">
        <div className="flex justify-between mb-6 divide-x divide-gray-600">
          {/* Left Column */}
          <div className="w-1/2 px-6">
            <div className="flex  justify-between gap-3 items-center">
              <h2 className="text-base  text-red-600 border-l-4 border-red-400 pl-2 mb-4">
                Reservation Properties
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  label: "Stay Type",
                  value: currentReservation?.stayType || "None",
                  highlightColor: true,
                },
                {
                  label: "No Of Guests",
                  value: currentReservation?.noOfGuests ,
                  hasButton: true,
                },
                {
                  label: "Days Of Stay",
                  value: currentReservation?.daysOfStay || 0,
                },
                {
                  label: "CheckIn Time",
                  value:
                    formatMyanmarDateTime(
                      currentReservation?.checkInDateTime,
                    ) || "None",
                },
                {
                  label: "CheckOut Time",
                  value: currentReservation?.checkOutDateTime
                    ? formatMyanmarDateTime(
                        currentReservation?.checkOutDateTime,
                      )
                    : "None",
                },

                {
                  label: "Registered Staff",
                  value: currentReservation?.registerStaff || "None",
                },

                {
                  label: "Check-In Staff",
                  value: currentReservation?.checkInStaff || "None",
                },
                {
                  label: "Check-Out Staff",
                  value: currentReservation?.checkOutStaff || "None",
                },
              ].map((item, idx) => {
                // color logic mapping
                const colorClass =
                  {
                    NORMAL: "text-[#cc66ff]",
                    LONG: "text-red-600",
                    SECTION: "text-[#ffb31a]",
                  }[item.value] ||
                  (item.highlight ? "text-red-600 font-bold" : "text-black");

                const bgClass =
                  item.highlight && item.value !== "None" ? "bg-red-50" : "";

                return (
                  <div
                    key={idx}
                    className={`flex justify-between items-center py-2 px-3 rounded-md transition-colors ${bgClass}`}
                  >
                    <>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-700 font-medium ">
                          {item.label}
                        </span>
                      </div>
                    </>
                    <span className={`text-base  ${colorClass}`}>
                      {item.value}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="space-y-2 mt-4">
              <div className="flex items-center gap-2">
                <h2 className="text-base  text-red-600 border-l-4 border-red-400 pl-2 mb-4">
                  Contacts List
                </h2>
              </div>

              {currentReservation?.contacts?.length > 0 ? (
                currentReservation.contacts.map((contact, index) => (
                  <div
                    key={contact.id || index}
                    className="py-2 px-3 rounded-md bg-gray-50"
                  >
                    <div className=" flex justify-between gap-5 items-center">
                      <p className="text-gray-700 font-medium ">
                        {contact.name}
                      </p>
                      <p className="text-gray-500 font-medium ">
                        {contact.relation}
                      </p>
                      <p className="text-black font-bold text-sm">
                        {contact.phone}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-xl text-center py-4 ">
                  No contacts available
                </p>
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="w-1/2 px-6">
            <div className="flex  justify-between gap-3 items-center">
              <h2 className="text-base  text-red-600 border-l-4 border-red-400 pl-2 mb-4">
                Room and Guest Properties
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  label: "Name",
                  value: currentReservation?.guestDetails?.name || "None",
                },
                {
                  label: "Room No",
                  value: currentReservation?.roomDetails?.no || "None",
                },
              ].map((item, idx) => {
                // color logic mapping
                const colorClass =
                  {
                    NORMAL: "text-[#cc66ff]",
                    LONG: "text-[#ff6699]",
                    SECTION: "text-[#ffb31a]",
                  }[item.value] ||
                  (item.highlight ? "text-red-600 font-bold" : "text-black");

                const bgClass = item.highlight
                  ? "bg-red-50"
                  : idx >= 6
                    ? "bg-gray-50"
                    : "";

                return (
                  <div
                    key={idx}
                    className={`flex justify-between items-center py-2 px-3 rounded-md transition-colors ${bgClass}`}
                  >
                    <span className="text-gray-700 font-medium ">
                      {item.label}
                    </span>
                    <span className={`text-base  ${colorClass}`}>
                      {item.value}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-5">
              <div className="flex  justify-between gap-3 items-center">
                <h2 className="text-base  text-red-600 border-l-4 border-red-400 pl-2 mb-4">
                  Payment
                </h2>
              </div>

              <div className="space-y-4">
                {[
                  {
                    label: "Price Per Night",
                    value: currentReservation?.price || 0,
                    highlight: true,
                    color: "text-blue-600",
                    showIf: currentReservation?.stayType === "LONG",
                    hasButton: true,
                  },
                  {
                    label: "Deposit",
                    value: (
                      <div className="flex items-center gap-2">
                        <span className="text-[#C39596] font-semibold text-xl">
                          {currentReservation?.deposit || 0} MMK
                        </span>

                        <span className="text-black  text-lg">
                          ({currentReservation?.depositType || "None"})
                        </span>
                      </div>
                    ),
                    highlight: true,
                    hasDepositButton: true,
                  },

                  {
                    label: "Total Price",
                    value: `${currentReservation?.totalPrice || 0} MMK`,
                    highlight: true,
                    color: "text-black",
                  },

                  {
                    label: "Left Price",
                    value: `${currentReservation?.leftPrice || 0} MMK`,
                    highlight: true,
                    color: "text-red-600",
                  },
                ]
                  .filter((item) =>
                    item.showIf !== undefined ? item.showIf : true,
                  ) //for long stay show
                  .map((item, idx) => {
                    // color logic mapping
                    const colorClass =
                      item.highlight && item.color
                        ? `${item.color} font-bold text-xl`
                        : {
                            NORMAL: "text-[#cc66ff]",
                            LONG: "text-[#ff6699]",
                            SECTION: "text-[#ffb31a]",
                          }[item.value] || "text-[#ffb31a]";

                    const bgClass = item.highlight
                      ? "bg-red-10"
                      : idx >= 6
                        ? "bg-gray-50"
                        : "";

                    return (
                      <div
                        key={idx}
                        className={`flex justify-between items-center py-2 px-3 rounded-md transition-colors ${bgClass}`}
                      >
                        <>
                          <div className="flex items-center gap-2">
                            <span className="text-gray-700 font-medium ">
                              {item.label}
                            </span>
                          </div>
                        </>

                        <span className={`text-base ${colorClass}`}>
                          {item.value}
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>
            <div className="py-5">
              <div className="flex  justify-between gap-3 items-center">
                <h2 className="text-base  text-red-600 border-l-4 border-red-400 pl-2 mb-4">
                  Refund
                </h2>
                <div className="flex gap-4 items-center">
                  {authData?.response?.role !== "STAFF" && (
                    <button
                      onClick={() => setOpen(true)}
                      className="group flex items-center gap-2 px-3 py-1.5 cursor-pointer
                    text-sm font-bold text-sky-600 rounded-lg transition-all duration-200 ease-in-out hover:text-regal-pink"
                    >
                      <PiHandDeposit className="w-5 h-5 transition-transform duration-200 group-hover:-rotate-12" />
                      Deposit Refund
                    </button>
                  )}
                  {/*{authData?.response?.role !== "STAFF" && (
                  <button
                    onClick={handlePaymentRefundPopup}
                    className="group flex items-center gap-2 px-3 py-1.5 cursor-pointer
                    text-sm font-bold text-orange-600 rounded-lg transition-all duration-200 ease-in-out hover:text-regal-pink"
                  >
                    <MdPayments  className="w-5 h-5 transition-transform duration-200 group-hover:-rotate-12" />
                    Payment Refund
                  </button>
                  )}*/}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationDetail;
