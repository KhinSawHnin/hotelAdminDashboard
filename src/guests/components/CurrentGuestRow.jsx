import React from 'react'

const CurrentGuestRow = ({currentCustomer}) => {

  return (
   <>
    {/* { currentCustomer .map((guest, idx) => (
          <tr key={idx} className="border-t hover:bg-gray-100">
            <td className="p-3">{idx + 1}</td>
            <td className="p-3">{guest.name}</td>
            <td className="p-3">{guest.phone}</td>
            <td className="p-3">{guest.email}</td>
            <td className="p-3">{guest.room}</td>
            <td className="p-3">{guest.nrc}</td>
            <td className="p-3">{guest.checkIn}</td>
            <td className="p-3">{guest.checkOut}</td>
            <td className="p-3">{guest.customerNo}</td>
            <td className="p-3">{guest.payment}</td>
          </tr>
        ))} */}
   </>
  )
}

export default CurrentGuestRow