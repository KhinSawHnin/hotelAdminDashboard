import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm, useFieldArray } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { createReservation } from "../../stores/reservationSlice";
import { fetchRoomNameList } from "../../stores/roomSlice";
import { fetchRoomNameDouble } from "../../stores/roomSlice";

import { getDateTime } from "../../utils/date";
import { useGuestList } from "../../guests/hooks/useGuestList";

// --- PRICE RULES ---
const PRICE_RULES = {
  24000: { 1: 24000, 2: 24000 + 15000 },
  30000: { 1: 30000, 2: 30000 + 15000 },
  34000: { 1: 24000, 2: 34000, 3: 34000 + 15000 },
  40000: { 1: 35000, 2: 40000, 3: 40000 + 15000 },
  48000: { 1: 43000, 2: 48000, 3: 48000 + 12000, 4: 48000 + 22000 },
};

const getGuestLimit = (basePrice) => {
  // console.log("getGuestLimit basePrice:", basePrice);
  if (!PRICE_RULES[basePrice]) return 1;
  return Object.keys(PRICE_RULES[basePrice]).length;
};

// console.log(getGuestLimit(48000));
// console.log(getGuestLimit("48000"));
// --- Price calculation helper ---
export const calculatePrice = (basePrice, guestCount = 1, discount = 0) => {
  const numericBase = Number(basePrice) || 0;
  const numericGuests = Math.max(1, Number(guestCount) || 1);
  const rules = PRICE_RULES[numericBase];

  const price = rules ? rules[numericGuests] ?? numericBase : numericBase;
  return Math.max(0, price - Number(discount || 0));
};

//Day Count

const getStayDays = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 1;

  const start = new Date(checkIn);
  const end = new Date(checkOut);

  const diffMs = end.getTime() - start.getTime();
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  return diffDays > 0 ? diffDays : 1;
};

export const useCreateReservation = (onSuccess) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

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
      checkOutDateTime:null,
      contacts: [],
      discount: 0,
      noOfGuests: 1,
      price: 0,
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

  // --- Watched fields ---
  const stayType = watch("stayType");
  // const roomType = watch("roomType");
  const guestName = watch("guestName");
  const guestNrc = watch("guestNrc");
  const guestCount = watch("noOfGuests");
  const roomId = watch("roomId");
  const discount = watch("discount") || 0;
  const checkInDateTime = watch("checkInDateTime");
  const checkOutDateTime = watch("checkOutDateTime");

  const isSection = stayType === "SECTION";

  useEffect(() => {
    dispatch(fetchRoomNameList());
    dispatch(fetchRoomNameDouble());
  }, [dispatch]);
  const { roomListNameList, roomListNameDouble } = useSelector(
    (state) => state.room
  );

  const activeRoomList =
    stayType === "SECTION" ? roomListNameDouble : roomListNameList;

  // console.log("room list is", activeRoomList);

  // Dynamic guest existence message
  useEffect(() => {
    if (!guestName || !guestNrc) {
      setMessage("");
      return;
    }

    const exists =
      Array.isArray(guestData) &&
      guestData.some(
        (g) =>
          String(g?.name || "").toLowerCase() ===
            String(guestName).toLowerCase() &&
          String(g?.nrc || "") === String(guestNrc)
      );

    setMessage(exists ? "" : "Guest does not exist! New guest will be created");
  }, [guestName, guestNrc, guestData]);

  // Automatically calculate price based on selected room, guest count, and discount
  useEffect(() => {
    if (!activeRoomList?.length) return;
    if (isSection) return;
    // if (!roomListName || !roomListName.length) return;

    const id = Number(roomId);
    const guests = Number(guestCount) || 1;

    if (!id) {
      setValue("price", 0);
      return;
    }

    const selectedRoom = activeRoomList.find((r) => Number(r.no) === id);
    if (!selectedRoom) {
      setValue("price", 0);
      return;
    }

    // Use API base price + PRICE_RULES adjustment
    const basePrice = selectedRoom.price;
    const finalPrice = calculatePrice(basePrice, guests, discount);
    const days = isSection ? 1 : getStayDays(checkInDateTime, checkOutDateTime);
    setValue("price", finalPrice * days);
  }, [
    roomId,
    guestCount,
    discount,
    activeRoomList,
    isSection,
    setValue,
  ]);

 const handleNewReservation = async (data) => {
  try {
 
    const checkIn = data.checkInDateTime ? new Date(data.checkInDateTime).toISOString().split("T")[0]: null;
    const checkOut = data.checkOutDateTime ? new Date(data.checkOutDateTime ).toISOString().split("T")[0] : null;
    const daysOfStay = checkOut && checkIn ? Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24)) : 1;


    const payload = {
      ...data,
      checkOutDateTime: data.checkOutDateTime || null, 
      daysOfStay,
      price: parseInt(data.price || 0, 10),
      deposit: parseInt(data.deposit || 0, 10),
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
    activeRoomList,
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
    dispatch,
    getGuestLimit,
    isSection,
  };
};

//API response မှာရှိတဲ့ price ကို base price အနေနဲ့သုံးပြီး
