import React from "react";
import usePricingList from "../hooks/usePricingList";
import { Link } from "react-router-dom";
import { BiEdit, BiTrash } from "react-icons/bi";
import { MdAddCard } from "react-icons/md";

const groupRoomsByType = (rooms) => {
  return rooms.reduce((acc, room) => {
    if (!acc[room.roomTypeId]) acc[room.roomTypeId] = [];
    acc[room.roomTypeId].push(room);
    return acc;
  }, {});
};

const PricingListTable = () => {
  const { pricingData, loading, authData } = usePricingList();

  if (loading) return <div>Loading...</div>;
  if (!pricingData || pricingData.length === 0)
    return <div>No pricing data available</div>;

  const groupedByType = groupRoomsByType(pricingData);
  const roomOrder = ["SR1", "SR2", "DR1", "DR2", "FR1"];

  return (
    <>
      <div className="px-8">
       <div className="flex justify-between items-center border-b border-gray-200 pb-4 my-6">
   <h2 className=" text-xl font-semibold  text-[#C51114BD]  py-5">
    Pricing List
  </h2>
  <button
    // onClick={() => handleAddVoucherPopup(currentReservation.id)}
    className="bg-regal-pink opacity-85 group flex items-center gap-2 px-3 py-1.5 cursor-pointer
                   text-sm font-bold text-white rounded-lg transition-all duration-200 ease-in-out hover:text-regal-pink"
  >
    <MdAddCard className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
    Add Pricing List
  </button>
</div>

      </div>
      <div className="flex flex-col gap-8 p-4 px-8">
        {roomOrder.map((typeId) => {
          const roomsOfType = groupedByType[typeId];
          if (!roomsOfType) return null;

          return (
            <div
              key={typeId}
              className="bg-white shadow rounded-lg overflow-hidden"
            >
              <h2 className=" text-xl font-semibold  text-[#C51114BD]  p-5">
                {roomsOfType[0].roomTypeName} ({typeId})
              </h2>

              <table className="w-full text-left  ">
                <thead>
                  <tr className="bg-[#C51114BD] text-white text-left">
                    <th className="p-3">No.</th>
                    <th className="p-3">Stay Type</th>
                    <th className="p-3">Room Type</th>

                    <th className="p-3">Hours</th>
                    <th className="p-3">Guest</th>
                    <th className="p-3">Base Price</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {roomsOfType.map((room, index) => (
                    <tr key={room.id} className="">
                      <td className="p-3">{index + 1}</td>
                      <td className="p-3">{room.stayType}</td>
                      <td className="p-3 max-w-[100px] break-words">
                        {room.roomTypeName}
                      </td>
                      <td className="p-3">
                        {room.hours ? `${room.hours} Hours` : "00 Hours"}
                      </td>
                      <td className="p-3">
                        {`${room.noOfGuests ?? 0} Guest${
                          room.noOfGuests === 1 ? "" : "s"
                        }`}
                      </td>
                      <td className="p-3">{room.price.toLocaleString()}</td>

                      <td className="p-4 flex gap-3">
                        {authData.response.role !== "STAFF" && (
                          <Link
                            // to={`/dashboard/guests_edit/${guest.id}`}
                            className="hover:scale-110 transition-transform duration-150"
                          >
                            <BiEdit className="size-5 text-blue-600" />
                          </Link>
                        )}
                        {authData.response.role !== "STAFF" && (
                          <>
                            <button
                              //   onClick={() => handleDeletePopup(guest.id)}
                              className="hover:scale-110 transition-transform duration-150"
                            >
                              <BiTrash className="size-5 text-red-600" />
                            </button>
                            {/* {deletePopup.isOpen && deletePopup.popupData === guest.id && (
              <>
                <DeletePopup
                  handleDelete={() => handleDelete(guest.id)}
                  handleDeleteCancel={handleDeleteCancel}
                  isDeleting={isDeleting}
                />
              </>
            )} */}
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default PricingListTable;
