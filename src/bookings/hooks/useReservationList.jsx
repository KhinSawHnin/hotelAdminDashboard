import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteReservation, fetchReservation } from "../../stores/reservationSlice";
import { useForm } from "react-hook-form";
import { usePopup } from "../../common/hooks/usePopup";


export const useReservationList = () => {
  const dispatch = useDispatch();
  const deletePopup=usePopup();

  const { reservationData, loading, error, totalPages, totalItems } =useSelector(state => state.reservation);

//   console.log("reservationData",reservationData)

 const [isDeleting, setIsDeleting] = useState(false);
const authData = JSON.parse(localStorage.getItem("authData") || "{}");
   const [currentPage, setCurrentPage] = useState(1);
const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

     const handleDeletePopup=()=>{
    deletePopup.open();
  }
  const handleDeleteCancel=()=>{
    deletePopup.close();
  }

 const handleDelete=async(rId)=>{
    //   console.log("handleDelete called with id:", sId);
       if (!rId) return;

       try{
        setIsDeleting(true);
        await dispatch(deleteReservation(rId)).unwrap();
       dispatch(fetchReservation({ page:0, size: 12 }));
          deletePopup.close();
       } catch (err) {
      console.error("Delete failed:", err);
    } finally {
      setIsDeleting(false);
    }
  };

 const {
     
      control,
    } = useForm();

  useEffect(() => {
    dispatch(fetchReservation({ page, size }));
  }, [dispatch,page, size]);

  return {
    reservationData,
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
    control,
    authData,
    deletePopup,
    handleDeletePopup,
    handleDeleteCancel
    
  };
};
