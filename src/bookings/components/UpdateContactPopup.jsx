import React from "react";
import { IoIosRemoveCircleOutline, IoMdPersonAdd } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";

const UpdateContactPopup = ({
  fields,
  append,
  remove,
  register,
  handleSubmit,
  handleUpdateContacts,
  handleAddContactsCancel,
}) => {
  return (
    <>
      <div className="fixed inset-0 lg:left-[14%]  flex items-center justify-center bg-black/50 z-50">
        {/* Modal Box */}
        <div className="bg-white w-[560px] rounded-xl shadow-2xl overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="flex justify-between items-center px-4 py-3 border-b">
            <h1 className="font-semibold text-xl">Add Contacts</h1>
            <button
              onClick={handleAddContactsCancel}
              className="cursor-pointer"
            >
              <RxCross2 size={24} className="hover:text-red-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit(handleUpdateContacts)}>
            <div className="space-y-4 mt-4">
              {/* HEADER */}
              <div className="flex items-center justify-end">
                

                <button
                  type="button"
                  onClick={() => append({ name: "", phone: "", relation: "" })}
                  className="group flex items-center gap-2 px-3 py-1 text-sm font-bold text-[#C39596]"
                >
                  <IoMdPersonAdd className="size-6 group-hover:rotate-90" />
                  Add
                </button>
              </div>

              {/* CONTACT FIELDS */}
              {fields.length > 0 ? (
                fields.map((item, index) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-gray-50 p-4 rounded-lg"
                  >
                    <input
                      {...register(`contacts.${index}.name`)}
                      defaultValue={item.name}
                      placeholder="Name"
                      className="h-11 rounded-lg p-2 border"
                    />

                    <input
                      {...register(`contacts.${index}.phone`)}
                      defaultValue={item.phone}
                      placeholder="Phone"
                      className="h-11 rounded-lg p-2 border"
                    />

                    <input
                      {...register(`contacts.${index}.relation`)}
                      defaultValue={item.relation}
                      placeholder="Relation"
                      className="h-11 rounded-lg p-2 border"
                    />

                    <button
                      type="button"
                      onClick={() => {
                        console.log("Removing index:", index);
                        remove(index);
                      }}
                      className="text-red-500 flex justify-center"
                    >
                      <IoIosRemoveCircleOutline size={28} />
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm">No contacts available</p>
              )}
              <div className="flex justify-end gap-4 px-5 py-5">
                <button
                  type="button"
                  onClick={handleAddContactsCancel}
                  className="px-4 py-2 border text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] cursor-pointer rounded-lg hover:bg-[#C39596] hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 inline-flex items-center border text-white bg-[var(--color-regal-pink)] focus:ring-red-700 focus:border-red-500 rounded-lg hover:bg-red-700"
                >
                  Add Contacts
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default UpdateContactPopup;
