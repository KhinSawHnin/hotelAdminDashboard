import { useDispatch, useSelector } from "react-redux";
import { checkoutReservation } from "../../stores/reservationSlice";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

export const useCheckoutRoomChange = ()=>{
     const{id}=useParams();
   

      const dispatch = useDispatch();

    const checkoutData = useSelector(
    (state) => state.reservation.checkoutData
  );

   const handleCheckout = async( checkoutTime) => {
    const response= await dispatch(checkoutReservation({ id, checkout: checkoutTime })).unwrap();
    toast.success(response.response);
  };


  const onCheckout = () => {
    const checkoutTime = new Date().toISOString();
    handleCheckout( checkoutTime);
  };
  
  return {
    onCheckout,
    checkoutData,
  };
}