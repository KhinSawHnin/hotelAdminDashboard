import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchReservationById,
  updateContactPeople,
  updateDeposit,
  updateLongStayPrice,
  updateNoGuest,
} from "../../stores/reservationSlice";
// import { fetchRoomName } from "../../stores/roomSlice";
import { useFieldArray, useForm } from "react-hook-form";
import { usePopup } from "../../common/hooks/usePopup";
import toast from "react-hot-toast";

export const useReservationDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showSelect, setShowSelect] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [loading, setLoading] = useState(false);
  const updateLongStayPopup = usePopup();
  const updateNoGuestPopup = usePopup();
  const updateAddContactsPopup = usePopup();
  const updateDepositPopup=usePopup();
  const currentReservation = useSelector(
    (state) => state.reservation?.currentReservation
  );

  const { setValue } = useForm();

  const { register, control, handleSubmit, reset } = useForm({
    defaultValues: {
      contacts: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "contacts",
  });

  //  const selectedRoom = watch("roomId");

  // useEffect(() => {
  //   dispatch(fetchReservationById(id));
  // }, [dispatch, id]);

  useEffect(() => {
    if (id) {
      dispatch(fetchReservationById(id));
    }
  }, [id, dispatch]);

  const handleLongStayPopup = () => {
    updateLongStayPopup.open();
  };
  const handleLongStayCancel = () => {
    updateLongStayPopup.close();
  };

  const handleNoGuestPopup = () => {
    updateNoGuestPopup.open();
  };
  const handleNoGuestCancel = () => {
    updateNoGuestPopup.close();
  };

  const handleAddContactsPopup = () => {
    updateAddContactsPopup.open();
  };
  const handleAddContactsCancel = () => {
    updateAddContactsPopup.close();
  };

   const handleDepositPopup = () => {
   updateDepositPopup.open()
  }
  const handleDepositCancel = () => {
    updateDepositPopup.close();
  }

  //change price pr night
  const handleLongStayPrice = async (data) => {
    const { reservationId, price } = data;
    // console.log("data",data)
    try {
      setLoading(true);
      await dispatch(
        updateLongStayPrice({
          id: currentReservation.id,
          newReservationId: reservationId,
          price,
        })
      ).unwrap();
     await dispatch(fetchReservationById(currentReservation.id));
      // navigate("/dashboard/reservation");
      updateLongStayPopup.close();
    } catch (error) {
      toast.error(error.message);
    }
  };

  //change no guest
  const handleNoGuestChange = async (data) => {
    const { guestId, guests } = data;
    // console.log("data", data);
    try {
      setLoading(true);
      await dispatch(
        updateNoGuest({
          id: currentReservation.id,
          newGuestId: guestId,
          guests,
        })
      ).unwrap();

     await dispatch(fetchReservationById(currentReservation.id));
      updateNoGuestPopup.close();
    } catch (error) {
      toast.error(error.message);
    }
  };

  //update people

  const handleUpdateContacts = async (data) => {
    // console.log("data is", data);

    try {
      if (!currentReservation?.id) {
        toast.error("Reservation not found");
        return;
      }

      const payload = data.contacts.map((contact) => ({
        id: contact.id ?? null,
        name: contact.name?.trim(),
        phone: contact.phone?.trim(),
        relation: contact.relation,
      }));

      await dispatch(
        updateContactPeople({
          id: currentReservation.id,
          contacts: payload,
        })
      ).unwrap();

      await dispatch(fetchReservationById(currentReservation.id));
      updateAddContactsPopup.close();
    } catch (error) {
      console.error("Update contacts error:", error);
      toast.error(error?.message || "Failed to update contacts");
    }
  };

  const cancelButton = currentReservation?.status === "BOOKING";

  const hideActionButtons =
    currentReservation?.status === "FINISHED" ||
    currentReservation?.status === "CANCELED";

  useEffect(() => {
    if (currentReservation?.roomDetails?.no) {
      setValue("roomId", Number(currentReservation.roomDetails.no));
    }
  }, [currentReservation]);

  useEffect(() => {
    if (currentReservation?.contacts) {
      reset({
        contacts: currentReservation.contacts,
      });
    }
  }, [currentReservation, reset]);

//update deposit
   const handleUpdateDeposit = async (data) => {
    const { dId, deposit } = data;
    // console.log("data", data);
    try {
      setLoading(true);
      await dispatch(
        updateDeposit({
          id: currentReservation.id,
          newDepositId: dId,
          deposit,
        })
      ).unwrap();

     await dispatch(fetchReservationById(currentReservation.id));
      updateDepositPopup.close();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return {
    currentReservation,
    showSelect,
    selectedRoom,
    setSelectedRoom,
    cancelButton,
    hideActionButtons,
    handleLongStayPrice,
    handleLongStayPopup,
    handleLongStayCancel,
    updateLongStayPopup,
    loading,
    handleNoGuestPopup,
    handleNoGuestCancel,
    updateNoGuestPopup,
    handleNoGuestChange,
    register,
    handleSubmit,
    fields,
    append,
    remove,
    control,
    handleUpdateContacts,
    updateAddContactsPopup,
    handleAddContactsPopup,
    handleAddContactsCancel,
     handleDepositCancel,
    updateDepositPopup,
    handleUpdateDeposit,
     handleDepositPopup
  };
};
