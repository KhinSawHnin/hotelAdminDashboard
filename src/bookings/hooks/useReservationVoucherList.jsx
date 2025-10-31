import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchReservationVoucherById } from "../../stores/financeSlice";


export const useReservationVoucherList=()=>{
      const { id } = useParams();
       const dispatch = useDispatch();

  const {financeData,loading} = useSelector((state) => state.finance);
  
 const [activeStatus, setActiveStatus] = useState("Unpaid");
 

  useEffect(() => {
    dispatch(fetchReservationVoucherById({reservationId: id} ));
  }, [dispatch, id]);
 
  return {
    financeData,
    loading
  ,activeStatus, 
  setActiveStatus
   
 
  };
};
