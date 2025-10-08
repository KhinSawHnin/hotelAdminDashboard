import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteStaff, fetchStaff } from "../../stores/staffSlice";
import toast from "react-hot-toast";

export const useStaffList = () => {
  const dispatch = useDispatch();
  

  const { staffData, loading, error, totalPages, totalItems } =useSelector(state => state.staff);

 const [isDeleting, setIsDeleting] = useState(false);


 const handleDelete=async(sId)=>{
    //   console.log("handleDelete called with id:", sId);
       if (!sId) return;

       try{
        setIsDeleting(true);
        await dispatch(deleteStaff(sId)).unwrap();
       dispatch(fetchStaff({ page:0, size: 12 }));
       } catch (err) {
      console.error("Delete failed:", err);
    } finally {
      setIsDeleting(false);
    }
  };



  useEffect(() => {
    dispatch(fetchStaff({ page: 0, size: 10 }));
  }, [dispatch]);

  return {
    staffData,
    loading,
    error,
    totalPages,
    totalItems,
    handleDelete,
    isDeleting
  };
};
