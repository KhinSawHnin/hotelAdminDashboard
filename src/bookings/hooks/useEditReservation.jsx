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
// import { calculatePrice } from "./useCreateReservation";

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
    checkOutTime: "",
    contacts: [],
    roomId: 0,
    noOfGuests: "",
    stayType: "",
    discount: "",
    price: "",
    deposit: "",
    note: ""
  } });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "contacts",
  });

  
const roomId = Number(watch("roomId"));

const guestCount = watch("noOfGuests") || 1;
const discount = watch("discount") || 0;

useEffect(() => {
  if (!roomListName   || !roomListName  .length) return;

  const id = Number(roomId);
  const guests = Number(guestCount);

  if (!id) {
    setValue("pricePerNight", 0);
    return;
  }

  const selectedRoom = roomListName.find((r) => Number(r.no) === id);
  if (!selectedRoom) {
    setValue("pricePerNight", 0);
    return;
  }

  // const finalPrice = calculatePrice(selectedRoom.price, guests, discount);
  // setValue("pricePerNight", finalPrice);
}, [roomId, guestCount, discount, roomListName  , setValue]);


useEffect(() => {
  if (currentReservation) {
    reset({
      guestName: currentReservation.guestDetails?.name,
      guestNrc: currentReservation.guestDetails?.nrc,
      phone: currentReservation.guestDetails?.phone?.[0] || "",
      noOfGuests: currentReservation.noOfGuests,
      stayType: currentReservation.stayType,
      checkInTime: currentReservation?.checkInTime || null,
      checkOutTime: currentReservation?.checkOutTime || null,
      roomId: currentReservation.roomDetails?.no,
      discount: currentReservation.discount,
      price: currentReservation.price,
      deposit: currentReservation.deposit,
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
    // console.log("reservation update data",getDateTime(data.checkInTime))
// console.log("data is for edit",data)
    try {
      setIsSending(true);
      const reservationPayload = {
        ...data,
        checkInTime: getDateTime(data.checkInTime),
        checkOutTime: getDateTime(data.checkOutTime),
        price: parseInt(data.price),
        deposit: parseInt(data.deposit),
        noOfGuests: parseInt(data.noOfGuests),
        roomId: parseInt(data.roomId),
        discount: parseInt(data.discount),
        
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
    currentReservation,
    control,
    navigate,
    roomListName,
    fields,
    append,
    remove,
    isSending
  
   
  };
};
