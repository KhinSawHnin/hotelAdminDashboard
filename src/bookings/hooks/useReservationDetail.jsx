import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { fetchReservationById } from "../../stores/reservationSlice";

export const useReservationDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const currentReservation = useSelector((state) => state.reservation?.currentReservation);
  console.log("currentReservation",currentReservation)

  useEffect(() => {
    dispatch(fetchReservationById(id));
  }, [dispatch, id]);

  // update toggled state after Reservation is fetched
//   useEffect(() => {
//     if (currentReservation) {
//       setToggled(currentReservation.enabled);
//     }
//   }, [currentReservation]);

//   const [toggled, setToggled] = useState(false);

//   const handleToggleEnable = async () => {
//     if (!currentReservation) return;
//     try {
//       const updatedReservationEnable = await dispatch(
//         toggleReservationEnabled({
//           id: currentReservation.id,
//           enabled: currentReservation.enabled,
//         })
//       ).unwrap();
//       setToggled(updatedReservationEnable.enabled);
//       await dispatch(fetchReservationById(id));
//       //  console.log("updatedReservationEnable",updatedReservationEnable)
//       toast.success(updatedReservationEnable.message);
//     } catch (err) {
//       console.error("Error toggling enabled:", err);
//     }
//   };

  return {
    currentReservation,
 
  };
};
