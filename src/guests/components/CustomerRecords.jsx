import React from 'react'

const CustomerRecords = () => {
 const recordData = [
    {
      name: "Tester",
      phone: "09123456789",
      email: "tester@gmail.com",
      room: "SR-101",
      nrc: "9NYU(N)123456",
      checkIn: "2025-01-01",
      checkOut: "2025-01-10",
      customerNo: "2",
      payment: "Kpay",
    },
    {
      name: "Tester",
      phone: "09123456789",
      email: "tester@gmail.com",
      room: "SR-101",
      nrc: "9NYU(N)123456",
      checkIn: "2025-01-01",
      checkOut: "2025-01-10",
      customerNo: "2",
      payment: "Kpay",
    },
   
    {
      name: "Tester",
      phone: "09123456789",
      email: "tester@gmail.com",
      room: "SR-101",
      nrc: "9NYU(N)123456",
      checkIn: "2025-01-01",
      checkOut: "2025-01-10",
      customerNo: "2",
      payment: "Kpay",
    }
  ];
  return (
    <>
      <div className="overflow-x-auto shadow-md rounded  bg-white">

    <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
      <thead>
        <tr className="bg-[#9D505196] text-white text-left rounded-lg px-4">
          <th className="p-3 font-serif">No.</th>
          <th className="p-3 font-serif">Name</th>
          <th className="p-3 font-serif">Phone no</th>
          <th className="p-3 font-serif">Email</th>
          <th className="p-3 font-serif">Room No</th>
          <th className="p-3 font-serif">NRC</th>
          <th className="p-3 font-serif">Check-in</th>
          <th className="p-3 font-serif">Check-out</th>
          <th className="p-3 font-serif">Customer No</th>
          <th className="p-3 font-serif">Payment</th>
        </tr>
      </thead>
      <tbody>
      {recordData .map((guest, idx) => (
                <tr key={idx} className=" hover:bg-gray-100 h-[50px]">
                  <td className="p-2 font-serif">{idx + 1}</td>
                  <td className="p-2 font-serif">{guest.name}</td>
                  <td className="p-2 font-serif">{guest.phone}</td>
                  <td className="p-2 font-serif">{guest.email}</td>
                  <td className="p-2 font-serif">{guest.room}</td>
                  <td className="p-2 font-serif">{guest.nrc}</td>
                  <td className="p-2 font-serif">{guest.checkIn}</td>
                  <td className="p-2 font-serif">{guest.checkOut}</td>
                  <td className="p-2 font-serif">{guest.customerNo}</td>
                  <td className="p-2 font-serif">{guest.payment}</td>
                </tr>
              ))}

      </tbody>
    </table>
   
  </div>
   <div className="flex justify-end items-center p-3 text-sm">
      <span>{`<< < 1 out of 1 > >>`}</span>
    </div>
    </>
  )
}

export default CustomerRecords