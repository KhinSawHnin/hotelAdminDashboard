import { useDispatch, useSelector } from "react-redux";

import { useForm } from "react-hook-form";
import { createReservation } from "../../stores/reservationSlice";
import { useEffect, useState } from "react";
import { fetchRoomName } from "../../stores/roomSlice";
import { useGuestList } from "../../guests/hooks/UseGuestsList";
import { useNavigate } from "react-router-dom";
import { useFieldArray } from "react-hook-form";

export const useCreateReservation = (onSuccess) => {
  const dispatch = useDispatch();
  const navigate=useNavigate();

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
     relations: [
        { name: "", phone: "", relation: "" }
      ]
  },
});

const { fields, append, remove } = useFieldArray({
  control,
  name: "relations",
});

  const [message, setMessage] = useState("");
  // const [showCreateGuestBtn, setShowCreateGuestBtn] = useState(false);
  const [showSelect, setShowSelect] = useState(false);
  const { guestData } = useGuestList();
  const { roomListName } = useSelector((state) => state.room);
  // if (!roomListName) return;
  // console.log("GuestList", guestData)

  const roomType = watch("stayType");
 

  const guestName = watch("guestName");
  const guestNrc = watch("guestNrc");

  // Dynamic check while typing
  useEffect(() => {
    if (!guestName || !guestNrc) {
      setMessage("");
      // setShowCreateGuestBtn(false);
      return;
    }

    const exists = guestData.find(
      (guest) =>
        guest.name.toLowerCase() === guestName.toLowerCase() &&
        guest.nrc === guestNrc
    );

    if (!exists) {
      setMessage("Guest does not exist! New guest will be created ");
      // setShowCreateGuestBtn(true);
    } else {
      setMessage("");
      // setShowCreateGuestBtn(false);
    }
  }, [guestName, guestNrc,guestData]);

 useEffect(() => {
    if (roomType) {
      dispatch(fetchRoomName(roomType));
    }
  }, [roomType, dispatch]);


  const handleNewReservation = async (data) => {
    console.log("data", data);

    const exists = guestData.find(
      (guest) =>
        guest.name.toLowerCase() === data.guestName.toLowerCase() &&
        guest.nrc === data.guestNrc
    );

    if (!exists) {
      setMessage("Guest does not exist! New guest will be created");
      // setShowCreateGuestBtn(true);
      return;
    }

    try {
      const newReservationPayload = {
        ...data,
        checkInTime: new Date(data.checkInTime).toISOString(),
        // checkInTime: new Date(data.checkInTime).toISOString().split("T")[0],
        pricePerNight: parseInt(data.pricePerNight),
        depositAmount: parseInt(data.depositAmount),
        noOfGuests: parseInt(data.noOfGuests),
        roomId: parseInt(data.roomId),
      };
      await dispatch(createReservation(newReservationPayload)).unwrap();
      navigate("/dashboard/reservation")
      reset();
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Registration error:", error);
    }
  };

//  const handleCreateGuest = () => {
//     navigate("/dashboard/guests_register")
//   };

  const handleChangeRoomClick = () => {
 setShowSelect(true);
  setValue("roomId", ""); 
};

const closeChangeRoom=()=>{
setShowSelect(false)       
}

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
   handleChangeRoomClick,
   showSelect, 
   closeChangeRoom,
   setShowSelect,
   fields,        
  append,        
  remove
  


  }
};
