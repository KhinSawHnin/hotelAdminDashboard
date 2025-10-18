import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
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
