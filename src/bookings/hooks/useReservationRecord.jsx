import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchReservationRecords } from "../../stores/reservationSlice";
import { useForm } from "react-hook-form";

export const useReservationRecord=()=>{
    const dispatch = useDispatch();
  

  const { reservationRecordData, loading, error, totalPages, totalItems } =useSelector(state => state.reservation);

const{control}=useForm();

 const [isDeleting, setIsDeleting] = useState(false);

   const [currentPage, setCurrentPage] = useState(1);
const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

 const handleDelete=async(rId)=>{
    //   console.log("handleDelete called with id:", sId);
    //    if (!rId) return;

    //    try{
    //     setIsDeleting(true);
    //     await dispatch(deleteReservation(rId)).unwrap();
    //    dispatch(fetchReservation({ page:0, size: 12 }));
    //    } catch (err) {
    //   console.error("Delete failed:", err);
    // } finally {
    //   setIsDeleting(false);
    // }
  };



  useEffect(() => {
    dispatch(fetchReservationRecords({ page, size }));
  }, [dispatch,page, size]);

  return {
    reservationRecordData,
    loading,
    error,
    totalPages,
    totalItems,
    setPage,
    size,
    setSize,
    currentPage:page,
    handleDelete,
    isDeleting,
    control
   
  };
};
