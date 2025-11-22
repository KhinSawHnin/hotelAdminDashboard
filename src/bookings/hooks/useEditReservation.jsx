import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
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
  const { roomListName } = useSelector((state) => state.room);
  const currentReservation = useSelector(
    (state) => state.reservation.currentReservation
  );

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { isSubmitting, errors },
  } = useForm({ defaultValues: { checkInTime: null, contacts: [] ,roomId:" "} });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "contacts",
  });

  useEffect(() => {
    if (currentReservation) {
      setValue(
        "checkInTime",
        currentReservation.checkInTime
          ? new Date(currentReservation.checkInTime)
          : null
      );
       setValue("roomId", currentReservation.roomDetails.no);
      setValue("pricePerNight", currentReservation.pricePerNight);
      setValue("depositAmount", currentReservation.depositAmount);
      setValue("noOfGuests", currentReservation.noOfGuests);
      setValue("stayType", currentReservation.stayType);
      setValue("guestName", currentReservation.guestDetails?.name);
      setValue("guestNrc", currentReservation.guestDetails?.nrc);
      setValue("phone", currentReservation.guestDetails?.phoneList?.[0] || "");
      setValue("discountAmount", currentReservation?.discountAmount || 0);
      setValue("staffName", currentReservation.staffDetails?.name || "None");
      setValue("note", currentReservation.note || "None");
      setValue("contacts", currentReservation.contacts || [],);
      
     
   
    }
  }, [currentReservation, setValue, append]);

  //fetch staff by id
  useEffect(() => {
    if (id) {
      dispatch(fetchReservationById(id));
    }
  }, [id, dispatch]);

  const handleUpdateReservation = async (data) => {
    console.log("reservation update",data)
    try {
      setIsSending(true);
      const ReservationPayload = {
        ...data,
        checkInTime: new Date(data.checkInTime).toISOString(),
        pricePerNight: parseInt(data.pricePerNight),
        depositAmount: parseInt(data.depositAmount),
        noOfGuests: parseInt(data.noOfGuests),
        roomId: parseInt(data.roomId),
        discountAmount: parseInt(data.discountAmount),
        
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
    roomListName,
    fields,
    append,
    remove,
  };
};
