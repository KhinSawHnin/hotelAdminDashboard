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
import { getHours } from "./useCreateReservation";
import { fetchPricingAmount } from "../../stores/financeSlice";
import { useMemo } from "react";
import { fetchRoomNameDouble, fetchRoomNameList } from "../../stores/roomSlice";
// import { calculatePrice } from "./useCreateReservation";

export const useEditReservation = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { pricingAmountData } = useSelector((state) => state.finance);
  const currentReservation = useSelector(
    (state) => state.reservation.currentReservation,
  );

  // console.log("currentReservation",currentReservation)
  // console.log("CurrentReservation StayType:", currentReservation?.stayType);
  const {
    register,
    handleSubmit,
    setValue,
    control,
    watch,
    reset,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      checkInDateTime: null,
      checkOutDateTime: null,
      contacts: [],
       roomId: currentReservation.roomDetails?.no,
      // roomId: 0,
      noOfGuests: "",
      stayType: "",
      // discount: "",
      price: "",
      deposit:"",
      note: "",
      extraPrice:""
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "contacts",
  });
  const roomId = Number(
    watch("roomId") || currentReservation?.roomDetails?.no || 0,
  );
  const guests = Number(watch("noOfGuests") || 1);
  const stayType = watch("stayType");

  const checkIn = watch("checkInDateTime");
  const checkOut = watch("checkOutDateTime");
  //  const discount = watch("discount");
   const deposit = watch("deposit") ;
   const  extraPrice = watch("extraPrice");
  
  const [isSending, setIsSending] = useState(false);

  const { roomListName } = useSelector((state) => state.room);
  const { roomListNameList, roomListNameDouble } = useSelector(
    (state) => state.room,
  );
  const activeRoomList = useMemo(() => {
    return stayType === "SECTION" ? roomListNameDouble : roomListNameList;
  }, [stayType, roomListNameList, roomListNameDouble]);
  const selectedRoom = useMemo(() => {
    return Array.isArray(activeRoomList)
      ? activeRoomList.find((room) => Number(room.no) === Number(roomId))
      : null;
  }, [roomId, activeRoomList]);
  // const roomType = selectedRoom?.type || selectedRoom?.roomType || "";
const roomType = selectedRoom?.roomType || selectedRoom?.type || currentReservation?.roomDetails?.roomType || "";

  const price = pricingAmountData?.response?.price || 0;
  
  useEffect(() => {
    if (!roomId || !stayType || !guests) {
      setValue("price", 0);
      return;
    }
    setValue("price", price > 0 ? price : 0);
    // if (price > 0) {
    //   setValue("price", price);
    // } else {
    //   setValue("price", 0);
    // }
  }, [price, roomId, stayType, guests, setValue]);

  useEffect(() => {
    dispatch(fetchRoomNameList());
    dispatch(fetchRoomNameDouble());
  }, [dispatch]);

  useEffect(() => {
    // console.log("Pricing trigger:", {
    //   roomType,
    //   stayType,
    //   guests,
    //   checkIn,
    //   checkOut,
    // });

    if (!roomId || !stayType || !roomType) return;

    // SECTION = Hours only (guest=null/ignored)
    // if (stayType === "SECTION") {
    //   const hours = getHours(checkIn, checkOut);
    //   console.log("Hour", hours);
    //   if (!hours) {
    //     console.log("SECTION: Need checkIn/checkOut dates");
    //     return;
    //   }

    //   dispatch(
    //     fetchPricingAmount({
    //       roomType,
    //       stayType,
    //       noOfGuests: Number(guests),
    //       hours: Number(hours),
    //     }),
    //   );
    // }
    //  NORMAL/LONG = Hours null OK, guests required
    if (stayType === "NORMAL" || stayType === "LONG") {
      dispatch(
        fetchPricingAmount({
          roomType,
          stayType,
          noOfGuests: Number(guests || 1),
          hours: null,
        }),
      );
    }
  }, [roomId, stayType, guests, roomType, checkIn, checkOut, dispatch]);

  useEffect(()=>{

 if(stayType === "SECTION"){

  setValue("updateDateTime",null)

 }

},[stayType])

  useEffect(() => {
    if (currentReservation) {
      reset({
        guestName: currentReservation.guestDetails?.name,
        guestNrc: currentReservation.guestDetails?.nrc,
        phone: currentReservation.guestDetails?.phone || "",
        noOfGuests: currentReservation.noOfGuests,
        depositType: currentReservation.depositType,
        stayType: currentReservation.stayType,
        roomType: currentReservation?.roomDetails?.roomType || "",
        checkInDateTime: currentReservation?.checkInDateTime || null,
        checkOutDateTime: currentReservation?.checkOutDateTime || null,
        roomId: currentReservation.roomDetails?.no,
        // discount: currentReservation.discount,
        price: currentReservation.price,
        deposit: currentReservation.deposit,
        extraPrice: currentReservation.extraPrice,
        note: currentReservation.guestDetails?.notes,
        contacts: currentReservation.contacts || [],
        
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
    console.log("data is for edit",data)
    try {
      setIsSending(true);
      const reservationPayload = {
        ...data,
        checkInDateTime:data.checkInDateTime,
        checkOutDateTime:data.checkOutDateTime || null,
         ...(stayType !== "SECTION" && {
        updateDateTime: new Date().toLocaleString("sv-SE", {
          timeZone: "Asia/Yangon",
          hour12: false,
        }).replace(" ", "T"), // YYYY-MM-DDTHH:MM:SS format
        
      }),
        price: parseInt(data.price),
        deposit: parseInt(data.deposit),
        extraPrice: parseInt(data.extraPrice),
        noOfGuests: parseInt(data.noOfGuests),
        roomId: parseInt(data.roomId),
        // discount: parseInt(data.discount),
      };
      console.log("reservationPayload",reservationPayload)

      await dispatch(
        updateReservation({ id, reservationData: reservationPayload }),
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
    isSending,
    watch,
    activeRoomList,
    price,
    // discount,
    deposit,
    extraPrice,
    setValue
  };
};
