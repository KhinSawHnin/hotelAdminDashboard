import { useDispatch, useSelector } from "react-redux";
import {

  cancelReservation,
  changeRoom,
  checkoutReservation,
  extendDaysReservation,
  extendHoursReservation,
  fetchReservation,
  fetchReservationById,
  updateDeposit,
} from "../../stores/reservationSlice";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useState } from "react";
import { usePopup } from "../../common/hooks/usePopup";
import { useReservationDetail } from "./useReservationDetail";
import { fetchReservationVoucherById } from "../../stores/financeSlice";
// import { fetchReservationVoucherById } from "../../stores/financeSlice";
// import { useReservationVoucherList } from "./useReservationVoucherList";




export const useCheckoutRoomChange = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const checkoutPopup = usePopup();
  const extendHourPopup = usePopup();
  const extendDayPopup = usePopup();
  const cancelPopup = usePopup();
  const changeRoomPopup = usePopup();
  const paymentRefundPopup = usePopup();
  
  const checkoutData = useSelector((state) => state.reservation.checkoutData);
  const changeRoomData = useSelector(
    (state) => state.reservation.changeRoomData
  );

  const {currentReservation}=useReservationDetail();
  //  const{activeStatus,page,size,currentReservation}=useReservationVoucherList();
  const [loading, setLoading] = useState(false);
  const [isCancel, setIsCancel] = useState(false);

  const handleCheckoutPopup = () => {
    checkoutPopup.open();
  };
  const handleCheckoutCancel = () => {
    checkoutPopup.close();
  };

  const handleExtendHourPopup = () => {
    extendHourPopup.open();
  };
  const handleExtendHourCancel = () => {
    extendHourPopup.close();
  };

  const handleExtendDatePopup = () => {
    extendDayPopup.open();
  };
  const handleExtendDateCancel = () => {
    extendDayPopup.close();
  };

  const handleCancelPopup = () => {
    cancelPopup.open();
  };
  const handleReservationCancel = () => {
    cancelPopup.close();
  };

    const handleChangeRoomPopup = (id) => {
    changeRoomPopup.open(id);
  };
  const handleChangeRoomCancel = () => {
    changeRoomPopup.close();
  };
  const handlePaymentRefundPopup = () => {
   paymentRefundPopup.open()
  }
  const handlePaymentReundCancel = () => {
    paymentRefundPopup.close();
  }

   

  //checkout
  const handleCheckout = async (checkoutTime) => {
    try {
      const response = await dispatch(
        checkoutReservation({ id, checkout: checkoutTime })
      ).unwrap();
      toast.success(response.message);
      navigate("/dashboard/reservation");
      //  await dispatch(fetchReservationById(currentReservation.id));
      checkoutPopup.close();
    } catch (error) {
      toast.error(error.message);
    }
  };
  //check out
  const onCheckout = () => {
    const checkoutTime = new Date().toISOString();
    handleCheckout(checkoutTime);
  };

  //change room

  const handleChangeRoom = async (data) => {
    // console.log("data is",data)
    const { roomId, extraPrice } = data;
    try {
      setLoading(true);
    //    console.log(
    //   "Changing room for reservation:",
    //   currentReservation.id,
    //   "to room:",
    //   roomId,
    //   "extraPrice:",
    //   extraPrice
    // );
      const response = await dispatch(changeRoom( {id: currentReservation.id, newRoomId: roomId, extraPrice })).unwrap();
      toast.success(response.message);
      await dispatch(fetchReservationById(currentReservation.id));
     
      changeRoomPopup.close();
    } catch (error) {
      toast.error(error);
    } finally {
      setLoading(false);
    }
  };

  //extend hours  create

  const handleExtendHours = async (data) => {
    try {
      const extendHourPayload = {
        id: id,
        hour: parseInt(data.hour),
        price: parseInt(data.price),
      };
      const response = await dispatch(
        extendHoursReservation(extendHourPayload)
      ).unwrap();

      toast.success(response.message);
       dispatch(fetchReservationVoucherById({  id }));
      extendHourPopup.close();
    } catch (error) {
      toast.error(error.message);
    }
  };

//   const refetchVouchers = () => {
//   const isPaid = activeStatus === "Paid";
//   dispatch(
//     fetchReservationVoucherById({
//       reservationId: id,
//       isPaid,
//       page,
//       size,
//     })
//   );
// };

  //extend days create
  const handleExtendDays = async (data) => {
    // console.log("User selected days:", data);

    try {
      const response = await dispatch(
        extendDaysReservation({
          id,
          day: data.day,
          price: parseInt(data.price),
        })
      ).unwrap();

      toast.success(response.message);
        dispatch(fetchReservationVoucherById({  id }));
      // refetchVouchers();
      extendDayPopup.close();
    } catch (error) {
      toast.error(error.message);
    }
  };

  //cancel
  const handleCancel = async (rId) => {
    //  console.log("Cancel id:", rId);

    try {
      setIsCancel(true);
      await dispatch(cancelReservation(rId)).unwrap();
      dispatch(fetchReservation({ page: 0, size: 12 }));
      cancelPopup.close();
       navigate("/dashboard/reservation");
    } catch (err) {
      console.error("Cancel failed:", err);
    } finally {
      setIsCancel(false);
    }
  };



  return {
    onCheckout,
    checkoutData,
    handleChangeRoom,
    changeRoomData,
    loading,
    checkoutPopup,
    handleCheckoutPopup,
    handleCheckoutCancel,
    handleExtendHours,
    extendHourPopup,
    handleExtendHourPopup,
    handleExtendHourCancel,
    handleExtendDays,
    extendDayPopup,
    handleExtendDatePopup,
    handleExtendDateCancel,
    handleCancel,
    cancelPopup,
    handleCancelPopup,
    handleReservationCancel,
    isCancel,
    changeRoomPopup,
    handleChangeRoomPopup,
    handleChangeRoomCancel,
    paymentRefundPopup,
    handlePaymentRefundPopup,
    handlePaymentReundCancel,
   

  };
};
