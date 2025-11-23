import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchReservation,
  fetchReservationById,
  updateReservation,
} from "../../stores/reservationSlice";
import { getDateTime } from "../../utils/date";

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
    watch,
    reset,
    formState: { isSubmitting, errors },
  } = useForm({ defaultValues: {
    checkInTime: "",
    contacts: [],
    roomId: 0,
    noOfGuests: "",
    stayType: "",
    discountAmount: "",
    pricePerNight: "",
    depositAmount: "",
    staffName: "",
    note: ""
  } });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "contacts",
  });

  


const roomId = watch("roomId");

//   useEffect(() => {
//     if (currentReservation?.roomDetails?.no) {
//       setValue("roomId", currentReservation?.roomDetails?.no);
//       setValue("contacts", currentReservation.contacts || []);
//     }
//   }, [currentReservation, setValue]);
useEffect(() => {
  if (currentReservation) {
    reset({
      guestName: currentReservation.guestDetails?.name,
      guestNrc: currentReservation.guestDetails?.nrc,
      phone: currentReservation.guestDetails?.phoneList?.[0] || "",
      noOfGuests: currentReservation.noOfGuests,
      stayType: currentReservation.stayType,
      checkInTime: currentReservation.checkInTime,
      roomId: currentReservation.roomDetails?.no,
      discountAmount: currentReservation.discountAmount,
      pricePerNight: currentReservation.pricePerNight,
      depositAmount: currentReservation.depositAmount,
      staffName: currentReservation.staffDetails?.name,
      note: currentReservation.guestDetails?.notes,
      contacts: currentReservation.contacts || []
    });
  }
}, [currentReservation, reset]);



  //fetch staff by id
  useEffect(() => {
    if (id) {
      dispatch(fetchReservationById(id));
    }
  }, [id, dispatch]);

  const handleUpdateReservation = async (data) => {
    console.log("reservation update data",getDateTime(data.checkInTime))

     console.log("reservation update data",(data))
    
    
    try {
      setIsSending(true);
      const reservationPayload = {
        ...data,
        checkInTime: getDateTime(data.checkInTime),
        pricePerNight: parseInt(data.pricePerNight),
        depositAmount: parseInt(data.depositAmount),
        noOfGuests: parseInt(data.noOfGuests),
        roomId: parseInt(data.roomId),
        discountAmount: parseInt(data.discountAmount),
        
      };
      

      await dispatch(
        updateReservation({ id, reservationData: reservationPayload })
      ).unwrap();
      await dispatch(fetchReservation({ page: 0, size: 10 })).unwrap();
      navigate("/dashboard/reservation");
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
    watch,
    roomId
  };
};
