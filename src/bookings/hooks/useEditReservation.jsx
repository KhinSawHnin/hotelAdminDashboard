import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchReservation,
  fetchReservationById,
  updateReservation,
} from "../../stores/reservationSlice";

export const useEditReservation = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isSending, setIsSending] = useState(false);

  const currentReservation = useSelector(
    (state) => state.reservation.currentReservation
  );

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { isSubmitting, errors },
  } = useForm({ defaultValues: {checkInTime: null } });

  useEffect(() => {
    if (currentReservation) {
      setValue(
        " checkInTime",
        currentReservation. checkInTime
          ? new Date(currentReservation. checkInTime)
          : null
      );
    }
  }, [currentReservation, setValue]);

  //fetch staff by id
  useEffect(() => {
    if (id) {
      dispatch(fetchReservationById(id));
    }
  }, [id, dispatch]);

  const handleUpdateReservation = async (data) => {
    try {
      setIsSending(true);
      const ReservationPayload = {
        ...data,
        checkInTime: new Date(data.checkInTime).toISOString(),
        pricePerNight: parseInt(data.pricePerNight),
        depositAmount: parseInt(data.depositAmount),
        noOfGuests: parseInt(data.noOfGuests),
        roomId: parseInt(data.roomId),
      };
      await dispatch(
        updateReservation({ id, ReservationData: ReservationPayload })
      ).unwrap();
      await dispatch(fetchReservation({ page: 0, size: 10 })).unwrap();
      navigate("/dashboard/reservations");
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsSending(false);
    }
  };

  return {
    register,
    handleSubmit,
    isSubmitting,
    handleUpdateReservation,
    errors,
    setValue,
    currentReservation,
    isSending,
    control,
    navigate,
  };
};
