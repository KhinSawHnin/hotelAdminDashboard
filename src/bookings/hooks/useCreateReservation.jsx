// import { useDispatch, useSelector } from "react-redux";

// import { useForm } from "react-hook-form";
// import { createReservation } from "../../stores/reservationSlice";
// import { useEffect, useState } from "react";
// import { fetchRoomName } from "../../stores/roomSlice";

// import { useNavigate } from "react-router-dom";
// import { useFieldArray } from "react-hook-form";
// import { getDateTime } from "../../utils/date";
// import { useGuestList } from "../../guests/hooks/useGuestList";

// const PRICE_RULES = {
//   24000: { 1: 24000, 2: 24000 + 15000 },
//   30000: { 1: 30000, 2: 30000 + 15000 },
//   34000: { 1: 24000, 2: 34000, 3: 34000 + 15000 },
//   40000: { 1: 30000, 2: 40000, 3: 40000 + 15000 },
//   48000: { 1: 43000, 2: 48000, 3: 48000 + 12000, 4: 48000 + 22000 },
// };
// // Price calculation 
// export const calculatePrice = (basePrice, guestCount = 1, discount = 0) => {
//   const numericBase = Number(basePrice) || 0;
//   const numericGuests = Math.max(1, Number(guestCount) || 1);
//   const priceRules = PRICE_RULES[numericBase];

//   const price = priceRules  ? priceRules [numericGuests] ?? numericBase : numericBase;
//   return Math.max(0, price - Number(discount || 0));
// };

// // console.log(calculatePrice(24000, 2, 5000)); // 24000 + 15000 - 5000 = 34000
// // console.log(calculatePrice(43000, 3, 10000)); // 60000 - 10000 = 50000

// export const useCreateReservation = (onSuccess) => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();


  
//   const {
//     register,
//     handleSubmit,
//     control,
//     formState: { isSubmitting, errors },
//     reset,
//     watch,
//     setValue,
//   } = useForm({
//     defaultValues: {
//       roomId:0,
//       contacts: [
//         // { name: "", phone: "", relation: "" }
//       ],
//       discountAmount: 0,
//     },
//   });

//   const { fields, append, remove } = useFieldArray({
//     control,
//     name: "contacts",
//   });

//   const [open, setOpen] = useState(false);
//   const [message, setMessage] = useState("");
//   // const [showCreateGuestBtn, setShowCreateGuestBtn] = useState(false);
  
//   const { guestData } = useGuestList();
//   const { roomListName } = useSelector((state) => state.room);
//   // if (!roomListName) return;
//   // console.log("GuestList", guestData)
//   // console.log("roomListName:",roomListName)

//   const roomType = watch("stayType");
//   const guestName = watch("guestName");
//   const guestNrc = watch("guestNrc");
//   const guestCount = watch("noOfGuests");
//   const roomId = watch("roomId");
//   const discountAmount = watch("discountAmount") || 0;

//     // Fetch room list when roomType changes
//   useEffect(() => {
//     if (roomType) {
//       dispatch(fetchRoomName(roomType));
//     }
//   }, [roomType, dispatch]);

//   // Dynamic check while typing
//   useEffect(() => {
//     if (!guestName || !guestNrc) {
//       setMessage("");
//       // setShowCreateGuestBtn(false);
//       return;
//     }

//     const exists = guestData.find(
//       (guest) =>
//         guest.name.toLowerCase() === guestName.toLowerCase() &&
//         guest.nrc === guestNrc
//     );

//     if (!exists) {
//       setMessage("Guest does not exist! New guest will be created ");
//       // setShowCreateGuestBtn(true);
//     } else {
//       setMessage("");
//       // setShowCreateGuestBtn(false);
//     }
//   }, [guestName, guestNrc, guestData]);

//   useEffect(() => {
//     if (roomType) {
//       dispatch(fetchRoomName(roomType));
//     }
//   }, [roomType, dispatch]);

//   // Automatically calculate price when roomId or guestCount or discount changes
//   useEffect(() => {
//     if (roomId && guestCount) {
//       const selectedRoom = roomListName.find((r) => r.no === parseInt(roomId));
//       if (selectedRoom) {
//         const price = calculatePrice(
//           selectedRoom.price,
//           guestCount,
//           discountAmount
//         );
//         setValue("pricePerNight", price);
//       }
//     }
//   }, [roomId, guestCount, discountAmount, roomListName, setValue]);

//   const handleNewReservation = async (data) => {
   

//     try {
//       const newReservationPayload = {
//         ...data,
//         checkInTime: getDateTime(data.checkInTime),
//         pricePerNight: parseInt(data.pricePerNight),
//         depositAmount: parseInt(data.depositAmount),
//         noOfGuests: parseInt(data.noOfGuests),
//         roomId: parseInt(data.roomId),
//       };

//       await dispatch(createReservation(newReservationPayload)).unwrap();
//       navigate("/dashboard/reservation");
//       reset();
//       if (onSuccess) onSuccess();
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   //  const handleCreateGuest = () => {
//   //     navigate("/dashboard/guests_register")
//   //   };


//   return {
    // register,
    // handleNewReservation,
    // isSubmitting,
    // errors,
    // handleSubmit,
    // roomListName,
    // control,
    // message,
    // navigate,
    // setValue,
    // watch,
    // fields,
    // append,
    // remove,
    // open,
    // setOpen,
    // dispatch
//   };
// };



import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm, useFieldArray } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { createReservation } from "../../stores/reservationSlice";
import { fetchRoomName } from "../../stores/roomSlice";
import { getDateTime } from "../../utils/date";
import { useGuestList } from "../../guests/hooks/useGuestList";

// --- PRICE RULES ---
const PRICE_RULES = {
  24000: { 1: 24000, 2: 24000 + 15000 },
  30000: { 1: 30000, 2: 30000 + 15000 },
  34000: { 1: 24000, 2: 34000, 3: 34000 + 15000 },
  40000: { 1: 30000, 2: 40000, 3: 40000 + 15000 },
  48000: { 1: 43000, 2: 48000, 3: 48000 + 12000, 4: 48000 + 22000 },
};

// --- Price calculation helper ---
export const calculatePrice = (basePrice, guestCount = 1, discount = 0) => {
  const numericBase = Number(basePrice) || 0;
  const numericGuests = Math.max(1, Number(guestCount) || 1);
  const rules = PRICE_RULES[numericBase];

  const price = rules ? rules[numericGuests] ?? numericBase : numericBase;
  return Math.max(0, price - Number(discount || 0));
};

export const useCreateReservation = (onSuccess) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const[open,setOpen]=useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
    reset,
    watch,
    setValue,
  } = useForm({
    defaultValues: {
      roomId: "",
      contacts: [],
      discountAmount: 0,
      noOfGuests: 1,
      pricePerNight: 0,
      
    },
  });


const { fields, append, remove } = useFieldArray({
  control,
  name: "contacts",
});
  const authData = JSON.parse(localStorage.getItem("authData") || "{}");
  const [message, setMessage] = useState("");
  // const [showCreateGuestBtn, setShowCreateGuestBtn] = useState(false);
  const [showSelect, setShowSelect] = useState(false);
  const { guestData } = useGuestList();
  const { roomListName } = useSelector((state) => state.room);
  // if (!roomListName) return;
  // console.log("GuestList", guestData)
  // console.log("roomListName:",roomListName)

  // --- Watched fields ---
  const roomType = watch("stayType");
  const guestName = watch("guestName");
  const guestNrc = watch("guestNrc");
  const guestCount = watch("noOfGuests");
  const roomId = watch("roomId");
  const discountAmount = watch("discountAmount") || 0;

  // --- Effects ---

  // Fetch room list when roomType changes
  useEffect(() => {
    if (roomType) {
      dispatch(fetchRoomName(roomType));
    }
  }, [roomType, dispatch]);

  // Dynamic guest existence message
  useEffect(() => {
    if (!guestName || !guestNrc) {
      setMessage("");
      return;
    }

    const exists = Array.isArray(guestData) &&
      guestData.some(
        (g) =>
          String(g?.name || "").toLowerCase() === String(guestName).toLowerCase() &&
          String(g?.nrc || "") === String(guestNrc)
      );

    setMessage(exists ? "" : "Guest does not exist! New guest will be created");
  }, [guestName, guestNrc, guestData]);

  // Automatically calculate price based on selected room, guest count, and discount
  useEffect(() => {
    if (!roomListName || !roomListName.length) return;

    const id = Number(roomId);
    const guests = Number(guestCount) || 1;

    if (!id) {
      setValue("pricePerNight", 0);
      return;
    }

    const selectedRoom = roomListName.find((r) => Number(r.no) === id);
    if (!selectedRoom) {
      setValue("pricePerNight", 0);
      return;
    }

    // Use API base price + PRICE_RULES adjustment
    const basePrice = selectedRoom.price;
    const finalPrice = calculatePrice(basePrice, guests, discountAmount);
    setValue("pricePerNight", finalPrice);
  }, [roomId, guestCount, discountAmount, roomListName, setValue]);



  const handleNewReservation = async (data) => {
    try {
      const payload = {
        ...data,
        checkInTime: getDateTime(data.checkInTime),
        pricePerNight: parseInt(data.pricePerNight || 0, 10),
        depositAmount: parseInt(data.depositAmount || 0, 10),
        noOfGuests: parseInt(data.noOfGuests || 1, 10),
        roomId: parseInt(data.roomId || 0, 10),
      };

      await dispatch(createReservation(payload)).unwrap();

      reset();
      if (onSuccess) onSuccess();
      navigate("/dashboard/reservation");
    } catch (err) {
      console.error("Reservation create failed:", err);
    }
  };

 

 
  return {
  register,
  handleNewReservation,
  isSubmitting,
  errors,
  handleSubmit,
  roomListName,
  control,
  message,
  navigate,
  setValue,
   watch,
   showSelect, 
   setShowSelect,
   fields,        
   append,        
   remove,
   open,
  setOpen,
   authData,
    dispatch
  


  }
};



//API response မှာရှိတဲ့ price ကို base price အနေနဲ့သုံးပြီး

// PRICE_RULES အရ guest count adjustment ကို dynamic လုပ်ပြီး