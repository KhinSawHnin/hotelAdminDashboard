import { useEffect} from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchReservationById } from "../../stores/reservationSlice";


export const useReservationDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const currentReservation = useSelector((state) => state.reservation?.currentReservation);
  

  useEffect(() => {
    dispatch(fetchReservationById(id));
  }, [dispatch, id]);
 
  return {
    currentReservation,
   
 
  };
};
