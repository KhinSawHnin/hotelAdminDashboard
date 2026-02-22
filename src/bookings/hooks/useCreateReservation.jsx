// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useForm, useFieldArray } from "react-hook-form";
// import { useNavigate } from "react-router-dom";
// import { createReservation } from "../../stores/reservationSlice";
// import { fetchRoomNameList } from "../../stores/roomSlice";
// import { fetchRoomNameDouble } from "../../stores/roomSlice";
// import { useGuestList } from "../../guests/hooks/useGuestList";

// // --- PRICE RULES ---
// const PRICE_RULES = {
//   24000: { 1: 24000, 2: 24000 + 15000 },
//   30000: { 1: 30000, 2: 30000 + 15000 },
//   34000: { 1: 24000, 2: 34000, 3: 34000 + 15000 },
//   40000: { 1: 35000, 2: 40000, 3: 40000 + 15000 },
//   48000: { 1: 43000, 2: 48000, 3: 48000 + 12000, 4: 48000 + 22000 },
// };

// const getGuestLimit = (basePrice) => {
//   // console.log("getGuestLimit basePrice:", basePrice);
//   if (!PRICE_RULES[basePrice]) return 1;
//   return Object.keys(PRICE_RULES[basePrice]).length;
// };

// // console.log(getGuestLimit(48000));
// // console.log(getGuestLimit("48000"));
// // --- Price calculation helper ---
// export const calculatePrice = (basePrice, guestCount = 1, discount = 0) => {
//   const numericBase = Number(basePrice) || 0;
//   const numericGuests = Math.max(1, Number(guestCount) || 1);
//   const rules = PRICE_RULES[numericBase];

//   const price = rules ? rules[numericGuests] ?? numericBase : numericBase;
//   return Math.max(0, price - Number(discount || 0));
// };

// //Day Count

// const getStayDays = (checkIn, checkOut) => {
//   if (!checkIn || !checkOut) return 1;

//   const start = new Date(checkIn);
//   const end = new Date(checkOut);

//   const diffMs = end.getTime() - start.getTime();
//   const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

//   return diffDays > 0 ? diffDays : 1;
// };

// export const useCreateReservation = (onSuccess) => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const [open, setOpen] = useState(false);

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
//       roomId: "",
//       checkOutDateTime:null,
//       contacts: [],
//       discount: 0,
//       noOfGuests: 1,
//       price: 0,
//     },
//   });

//    const { pricingAmountData } = useSelector(
//     (state) => state.finance
//   );
//   console.log("pricingAmountData",pricingAmountData)

//   const { fields, append, remove } = useFieldArray({
//     control,
//     name: "contacts",
//   });
//   const authData = JSON.parse(localStorage.getItem("authData") || "{}");
//   const [message, setMessage] = useState("");
//   // const [showCreateGuestBtn, setShowCreateGuestBtn] = useState(false);
//   const [showSelect, setShowSelect] = useState(false);
//   const { guestData } = useGuestList();

//   // --- Watched fields ---
//   const stayType = watch("stayType");
//   // const roomType = watch("roomType");
//   const guestName = watch("guestName");
//   const guestNrc = watch("guestNrc");
//   const guestCount = watch("noOfGuests");
//   const roomId = watch("roomId");
//   const discount = watch("discount") || 0;
//   const checkInDateTime = watch("checkInDateTime");
//   const checkOutDateTime = watch("checkOutDateTime");

//   const isSection = stayType === "SECTION";

//   useEffect(() => {
//     dispatch(fetchRoomNameList());
//     dispatch(fetchRoomNameDouble());
//   }, [dispatch]);
//   const { roomListNameList, roomListNameDouble } = useSelector(
//     (state) => state.room
//   );

//   const activeRoomList =
//     stayType === "SECTION" ? roomListNameDouble : roomListNameList;

//   console.log("room list is", activeRoomList);

//   // Dynamic guest existence message
//   useEffect(() => {
//     if (!guestName || !guestNrc) {
//       setMessage("");
//       return;
//     }

//     const exists =
//       Array.isArray(guestData) &&
//       guestData.some(
//         (g) =>
//           String(g?.name || "").toLowerCase() ===
//             String(guestName).toLowerCase() &&
//           String(g?.nrc || "") === String(guestNrc)
//       );

//     setMessage(exists ? "" : "Guest does not exist! New guest will be created");
//   }, [guestName, guestNrc, guestData]);

//   // Automatically calculate price based on selected room, guest count, and discount
//   useEffect(() => {
//     if (!activeRoomList?.length) return;
//     if (isSection) return;
//     // if (!roomListName || !roomListName.length) return;

//     const id = Number(roomId);
//     const guests = Number(guestCount) || 1;

//     if (!id) {
//       setValue("price", 0);
//       return;
//     }

//     const selectedRoom = activeRoomList.find((r) => Number(r.no) === id);
//     if (!selectedRoom) {
//       setValue("price", 0);
//       return;
//     }

//     // Use API base price + PRICE_RULES adjustment
//     const basePrice = selectedRoom.price;
//     const finalPrice = calculatePrice(basePrice, guests, discount);
//     const days = isSection ? 1 : getStayDays(checkInDateTime, checkOutDateTime);
//     setValue("price", finalPrice * days);
//   }, [
//     roomId,
//     guestCount,
//     discount,
//     activeRoomList,
//     isSection,
//     setValue,
//   ]);

//  const handleNewReservation = async (data) => {
//   try {

//     const checkIn = data.checkInDateTime ? new Date(data.checkInDateTime).toISOString().split("T")[0]: null;
//     const checkOut = data.checkOutDateTime ? new Date(data.checkOutDateTime ).toISOString().split("T")[0] : null;
//     const daysOfStay = checkOut && checkIn ? Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24)) : 1;

//     const payload = {
//       ...data,
//       checkOutDateTime: data.checkOutDateTime || null,
//       daysOfStay,
//       price: parseInt(data.price || 0, 10),
//       deposit: parseInt(data.deposit || 0, 10),
//       noOfGuests: parseInt(data.noOfGuests || 1, 10),
//       roomId: parseInt(data.roomId || 0, 10),
//     };

//     await dispatch(createReservation(payload)).unwrap();

//     reset();
//     if (onSuccess) onSuccess();
//     navigate("/dashboard/reservation");
//   } catch (err) {
//     console.error("Reservation create failed:", err);
//   }
// };

//   return {
//     register,
//     handleNewReservation,
//     isSubmitting,
//     errors,
//     handleSubmit,
//     activeRoomList,
//     control,
//     message,
//     navigate,
//     setValue,
//     watch,
//     showSelect,
//     setShowSelect,
//     fields,
//     append,
//     remove,
//     open,
//     setOpen,
//     authData,
//     dispatch,
//     getGuestLimit,
//     isSection,
//   };
// };

import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm, useFieldArray } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { fetchRoomNameList } from "../../stores/roomSlice";
import { fetchRoomNameDouble } from "../../stores/roomSlice";
import { createReservation } from "../../stores/reservationSlice";
// import { useGuestList } from "../../guests/hooks/useGuestList";
import { fetchPricingAmount } from "../../stores/financeSlice";
import { guestStatus } from "../../stores/guestSlice";
import { getDateTime } from "../../utils/date";

//  helpers
export const getHours = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return null;
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diffHr = end - start;
  return Math.ceil(diffHr / (1000 * 60 * 60));
};

export const useCreateReservation = (onSuccess) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const { statusGuestData } = useSelector((state) => state.guest);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      roomId: "",
      stayType: "",
      guestName: "",
      guestNrc: "",
      phone: "",
      noOfGuests: 1,
      depositType: null,
      price: 0,
      // discount:"",
      deposit:"",
      contacts:[],
      checkOutDateTime: null,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "contacts",
  });

  const { pricingAmountData } = useSelector((state) => state.finance);

  const { roomListNameList, roomListNameDouble } = useSelector(
    (state) => state.room,
  );

  // const { guestData } = useGuestList();

  //  watch fields
  const stayType = watch("stayType");
  const roomId = watch("roomId");
  const guests = watch("noOfGuests");
  // const discount = watch("discount") || 0;
  const deposit = watch("deposit");
  const checkIn = watch("checkInDateTime");
  const checkOut = watch("checkOutDateTime");
  // const guestName = watch("guestName");
  const guestNrc = watch("guestNrc");
  const isSection = stayType === "SECTION";

  //  rooms
  const activeRoomList = useMemo(() => {
    return stayType === "SECTION" ? roomListNameDouble : roomListNameList;
  }, [stayType, roomListNameList, roomListNameDouble]);
  const selectedRoom = useMemo(() => {
    return Array.isArray(activeRoomList)
      ? activeRoomList.find((room) => Number(room.no) === Number(roomId))
      : null;
  }, [roomId, activeRoomList]);
  const roomType = selectedRoom?.type || selectedRoom?.roomType || "";

  // console.log("Section,",roomListNameDouble)
  //to see price api value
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

  //  initial load
  useEffect(() => {
    dispatch(fetchRoomNameList());
    dispatch(fetchRoomNameDouble());
  }, [dispatch]);

  //  guest existence message

  const [message, setMessage] = useState("");

  // useEffect(() => {
  //   setMessage("");

  // }, [guestNrc, setMessage]);

  const handleCheckGuest = () => {
    setMessage("");
    if (!guestNrc) {
      setMessage("");
      reset({
        guestName: "",
        phone: "",
      });
      return;
    }

    dispatch(guestStatus(guestNrc));
  };

  useEffect(() => {
    if (!statusGuestData) {
      setMessage("");
      reset({
        guestNrc: "",
        guestName: "",
        phone: "",
      });
      return;
    }

    if (statusGuestData.code === 404) {
      setMessage("Create New Guest");
      reset({
        guestName: "",
        phone: "",
      });
      return;
    }

    const guest = statusGuestData.response;
    if (!guest) return;
    // console.log("data",guest)
    reset({
      guestNrc: guest.nrc,
      guestName: guest.name,
      phone: guest.phone,
    });

    // Friendly status message
    const msg =
      guest.status === "BLACKLIST"
        ? "This guest is currently restricted."
        : guest.status === "WARNING"
          ? "Please note: this guest has a prior warning."
          : guest.status === "GOOD"
            ? "This guest is okay for rent."
            : "";

    setMessage(msg);
  }, [statusGuestData, reset]);
  useEffect(() => {
    reset({
      guestNrc: "",
      guestName: "",
      phone: "",
    });
    setMessage("");
  }, []);


  //Section auto fill
useEffect(() => {
  if (!checkIn) return;

  if (stayType === "SECTION") {
    const start = new Date(checkIn);

    // Add 3 hours
    const checkOutDate = new Date(start.getTime() + 3 * 60 * 60 * 1000);

    console.log("checkOutDate", checkOutDate);

    // Format as local YYYY-MM-DDTHH:MM for <input type="datetime-local">
    // const yyyy = checkOutDate.getFullYear();
    // const mm = String(checkOutDate.getMonth() + 1).padStart(2, "0");
    // const dd = String(checkOutDate.getDate()).padStart(2, "0");
    // const hh = String(checkOutDate.getHours()).padStart(2, "0");
    // const min = String(checkOutDate.getMinutes()).padStart(2, "0");

    // const formatted = `${yyyy}-${mm}-${dd}T${hh}:${min}`;
  const formatted = getDateTime(checkOutDate);

    setValue("checkOutDateTime", formatted);

    const diffHr = (checkOutDate - start) / (1000 * 60 * 60);
    console.log("Hours difference:", diffHr); // should always be 3
  }

  // NORMAL → user selects manually
}, [checkIn, stayType, setValue]);





  //  pricing API call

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
    if (stayType === "SECTION") {
      const hours = getHours(checkIn, checkOut);
      console.log("Hour", hours);
      if (!hours) {
        console.log("SECTION: Need checkIn/checkOut dates");
        return;
      }

      dispatch(
        fetchPricingAmount({
          roomType,
          stayType,
          noOfGuests: Number(guests),
          hours: Number(hours),
        }),
      );
    }
    //  NORMAL/LONG = Hours null OK, guests required
    else if (stayType === "NORMAL" || stayType === "LONG") {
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

  //  submit
  const handleNewReservation = async (data) => {
    console.log("data is for create",data)
    try {
      const payload = {
        ...data,
        roomId: parseInt(data.roomId),
        noOfGuests: parseInt(data.noOfGuests),
        price: parseInt(data.price || 0),
        deposit: parseInt(data.deposit || 0),
        // discount: parseInt(data.discount || 0),
        depositType: data.depositType || null,
        checkOutDateTime: data.checkOutDateTime || null,
        contacts: data.contacts || [],
      };

      await dispatch(createReservation(payload)).unwrap();

      reset();
      onSuccess?.();
      navigate("/dashboard/reservation");
    } catch (err) {
      console.error("Reservation failed:", err);
    }
  };

  return {
    register,
    handleSubmit,
    handleNewReservation,
    control,
    errors,
    isSubmitting,
    activeRoomList,
    fields,
    append,
    remove,
    message,
    navigate,
    isSection,
    watch,
    selectedRoom,
    roomType,
    pricingAmountData,
    setValue,
    price,
    stayType,
    // discount,
    deposit,
    open,
    setOpen,
    handleCheckGuest,

  };
};
