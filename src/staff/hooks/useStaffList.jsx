import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteStaff, fetchStaff } from "../../stores/staffSlice";


export const useStaffList = () => {
  const dispatch = useDispatch();
  

  const { staffData, loading, error, totalPages, totalItems } =useSelector(state => state.staff);
  console.log("totalPage",totalPages)

 const [isDeleting, setIsDeleting] = useState(false);



  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10); 
  const [currentPage, setCurrentPage] = useState(1);

 const handleDelete=async(sId)=>{
    //   console.log("handleDelete called with id:", sId);
       if (!sId) return;

       try{
        setIsDeleting(true);
        await dispatch(deleteStaff(sId)).unwrap();
       dispatch(fetchStaff({page:currentPage-1,size: 10 }));
       } catch (err) {
      console.error("Delete failed:", err);
    } finally {
      setIsDeleting(false);
    }
  };



  useEffect(() => {
    dispatch(fetchStaff({ page, size }));
  }, [dispatch,page, size]);




  return {
    staffData,
    loading,
    error,
    handleDelete,
    isDeleting,
    setPage,
    size,
    setSize,
    currentPage:page,
    totalPages,
    totalItems,
    
  };
};
