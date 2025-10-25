import { useEffect} from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentGuestAll, fetchRecordGuestAll } from "../../stores/guestSlice";

export const useCurrentGuestList = () => {
  const dispatch = useDispatch();
  const { currentGuestData, loading, error, totalPages, totalItems,recordGuestData  } = useSelector(
    (state) => state.guest
  );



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
    totalPages,
    totalItems,
    recordGuestData
   
  };
};
