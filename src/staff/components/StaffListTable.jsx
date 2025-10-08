import React from 'react'
import { BiEdit, BiTrash } from 'react-icons/bi';
import { Link } from 'react-router-dom';
import image from "../../assets/images.png"

const StaffListTable = () => {
    const staffData = [ 
  {
    image:image,
    name: "Tester",
    joined_date: "2025-01-01",
    date_of_birth: "1997-01-29",
    position: "Frontend Developer",
    nrc: "12/ABC(N)123999",
    salary:"550,000"
  },
  {
     image:image,
    name: "Alice Johnson",
    joined_date: "2024-11-15",
    date_of_birth: "1996-03-20",
    position: "Frontend Developer",
    nrc: "12/ABC(N)123456",
     salary:"750,000"
  },
  {
     image:image,
    name: "Bob Smith",
    joined_date: "2023-08-01",
    date_of_birth: "1992-07-10",
    position: "Backend Engineer",
    nrc: "13/XYZ(N)654321",
     salary:"850,000"
  },
  {
     image:image,
    name: "Charlie Lee",
    joined_date: "2022-05-12",
    date_of_birth: "1990-12-25",
    position: "UI/UX Designer",
    nrc: "7/DEF(N)987654",
     salary:"550,000"
  },
  {
     image:image,
    name: "Diana Brown",
    joined_date: "2021-03-05",
    date_of_birth: "1998-09-14",
    position: "Project Manager",
    nrc: "9/GHI(N)112233",
     salary:"550,000"
  }
];

  return (
     <>
      <div className="overflow-x-auto shadow-md rounded  bg-white">
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 font-serif">
              <th className="p-3 font-serif">No.</th>
              <th className="p-3 font-serif">Image</th>
              <th className="p-3 font-serif">Name</th>
                <th className="p-3 font-serif">NRC</th>
              <th className="p-3 font-serif">Date of Birth</th>
              <th className="p-3 font-serif">Joined Date</th>
              <th className="p-3 font-serif">Position</th>
              
              <th className="p-3 font-serif">Action</th>
            </tr>
          </thead>
          <tbody>
            {staffData.map((staff, idx) => (
              <tr key={idx} className=" hover:bg-gray-100 h-[50px]">
                <td className="p-4 font-serif">{idx + 1}</td>
                <td className="p-4 font-serif"><img src={staff.image} className='size-8 rounded-full'/></td>
                <td className="p-4 font-serif">{staff.name}</td>
                 <td className="p-4 font-serif">{staff.nrc}</td>
                <td className="p-4 font-serif">{staff. date_of_birth}</td>
                <td className="p-4 font-serif">{staff.joined_date}</td>
                <td className="p-4 font-serif">{staff.position}</td>
             
               
                <td className="p-4 font-serif flex gap-4">
                  <Link
                    title="Edit"
                    className="hover:scale-110 transition-transform duration-150"
                  >
                    <BiEdit className="size-6 text-blue-600" />
                  </Link>
                  <button
                    title="Delete"
                    className="hover:scale-110 transition-transform duration-150"
                  >
                    <BiTrash className="size-6 text-red-600" />
                  </button>
                </td>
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

export default StaffListTable