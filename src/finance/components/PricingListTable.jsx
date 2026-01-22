import React from "react";
import usePricingList from "../hooks/usePricingList";
import { Link } from "react-router-dom";
import { BiEdit, BiTrash } from "react-icons/bi";
import { MdAddCard } from "react-icons/md";
import DeletePopup from "../../common/components/DeletePopup";

const groupRoomsByType = (rooms = []) => {
  if (!Array.isArray(rooms)) return {};
  return rooms.reduce((acc, room) => {
    if (!acc[room.roomTypeId]) acc[room.roomTypeId] = [];
    acc[room.roomTypeId].push(room);
    return acc;
  }, {});
};

const PricingListTable = () => {
  const {
    pricingData,
    loading,
    authData,
    isDeleting,
    handleDelete,
    handleDeletePopup,
    handleDeleteCancel,
    deletePopup,
  } = usePricingList();

  if (loading) return <div>Loading...</div>;
  if (!pricingData || pricingData.length === 0)
    return <div>No pricing data available</div>;

  const groupedByType = groupRoomsByType(pricingData);
  const roomOrder = ["SR1", "SR2", "DR1", "DR2", "FR1"];

  return (
    <>
      <div className="flex flex-col gap-8">
        {roomOrder.map((typeId) => {
          const roomsOfType = groupedByType[typeId];
          if (!roomsOfType) return null;

          return (
            <div
              key={typeId}
              className="overflow-x-auto max-w-full shadow-md rounded p-4 bg-white my-4"
            >
              <h2 className=" text-xl font-semibold  text-[#C51114BD]  p-5">
                {roomsOfType[0].roomTypeName} ({typeId})
              </h2>

              <table className="w-full text-left  ">
                <thead>
                  <tr className="bg-regal-pink opacity-85 text-white text-left">
                    <th className="p-3">No.</th>
                    <th className="p-3">Stay Type</th>
                    <th className="p-3">Room Type</th>

                    <th className="p-3">Hours</th>
                    <th className="p-3">Guest</th>
                    <th className="p-3">Price</th>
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
                        <span className="!font-semibold">
                          {room.hours ? `${room.hours} Hours` : "-"}
                        </span>
                      </td>

                      <td className="p-3">
                        {" "}
                        <span className="!font-semibold">{room.noOfGuests || "--"}</span>
                      </td>
                      <td className="p-3">{room.price.toLocaleString()}</td>

                      <td className="p-4 flex gap-3">
                        {authData.response.role !== "STAFF" && (
                          <Link
                            to={`/dashboard/pricing_edit/${room.id}`}
                            className="hover:scale-110 transition-transform duration-150"
                          >
                            <BiEdit className="size-5 text-blue-600" />
                          </Link>
                        )}
                        {authData.response.role !== "STAFF" && (
                          <>
                            <button
                              // onClick={() => handleDeletePopup(room.id)}
                              onClick={() => {
                                console.log(
                                  "Delete button clicked, room id:",
                                  room.id,
                                );
                                handleDeletePopup(room.id);
                              }}
                              className="hover:scale-110 transition-transform duration-150 cursor-pointer"
                            >
                              <BiTrash className="size-5 text-red-600" />
                            </button>
                            {deletePopup.isOpen &&
                              deletePopup.popupData === room.id && (
                                <>
                                  <DeletePopup
                                    handleDelete={() => handleDelete(room.id)}
                                    handleDeleteCancel={handleDeleteCancel}
                                    isDeleting={isDeleting}
                                  />
                                </>
                              )}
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
