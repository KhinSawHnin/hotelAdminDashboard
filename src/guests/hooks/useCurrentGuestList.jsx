import { useEffect, useState} from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentGuestAll, fetchRecordGuestAll } from "../../stores/guestSlice";

export const useCurrentGuestList = () => {
  const dispatch = useDispatch();
  const { currentGuestData, loading, error, totalPages, totalItems,recordGuestData,currentPage  } = useSelector(
    (state) => state.guest
  );

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10); 

  useEffect(() => {
    dispatch(fetchCurrentGuestAll({ }));
  }, [dispatch]);

   useEffect(() => {
    dispatch(fetchRecordGuestAll({ }));
  }, [dispatch]);

  
  return {
    currentGuestData,
    loading,
    error,
    setPage,
    size,
    setSize,
    currentPage:page,
    totalPages,
    totalItems,
    recordGuestData
   
  };
};
