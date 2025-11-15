import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { createPayment, fetchReservationVoucherById, fetchSelectedVouchers } from "../../stores/financeSlice";
import { useForm } from "react-hook-form";

export const useReservationVoucherList = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

    const {
      register,
      handleSubmit,
      formState: { isSubmitting, errors },
      reset,
    } = useForm()

  const { financeData, loading,selectedVouchers, loadingPayment } = useSelector((state) => state.finance);


  const [activeStatus, setActiveStatus] = useState("Unpaid");
  
  const [selectedIds, setSelectedIds] = useState([]);

  const [showPaymentModal, setShowPaymentModal] = useState(false);


  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch voucher list based on reservationId and status
  useEffect(() => {
    const isPaid = activeStatus === "Paid";
    dispatch(fetchReservationVoucherById({ reservationId: id,isPaid }));
  }, [dispatch, id,activeStatus]);

  // Toggle a single row checkbox
  const handleCheckboxChange = (id) => {
    setSelectedIds(
      (prev) =>
        prev.includes(id)
          ? prev.filter((item) => item !== id) // uncheck
          : [...prev, id] // check
    );
  };

  // Toggle header checkbox (select all / unselect all)
  const handleSelectAll = (data) => {
    if (selectedIds.length === data.length) {
      setSelectedIds([]); // uncheck all
    } else {
      setSelectedIds(data.map((v) => v.voucherNo)); // select all
    }
  };

    // Payment button click -> fetch selected vouchers
  const handlePaymentClick = async () => {
    
    try {
      await dispatch(fetchSelectedVouchers(selectedIds)).unwrap();
      setShowPaymentModal(true);
    } catch (err) {
      console.error( err);
    }
  };

  //payment create

  // const handleCreatePayment=async(data)=>{
  //  const totalAmount = selectedVouchers
  //     .filter(v => selectedIds.includes(v.voucherNo))
  //     .reduce((sum, v) => sum + v.price, 0);

  //     const createPaymentPayload = {
  //     paymentDate: new Date().toISOString().split("T")[0], 
  //     amount: totalAmount,
  //     paymentMethod: data.paymentMethod,
  //     notes: data.note || "",
  //     reservationId: selectedVouchers[0]?.reservationId, 
  //     voucherIds: selectedIds, // your selected voucher UUIDs
  //   };
  //   console.log("FINAL PAYLOAD:", createPaymentPayload);
  //   await dispatch(createPayment(createPaymentPayload)).unwrap();
  //    reset();
  //   setShowPaymentModal(false);
  //   };

    const handleCreatePayment = async (formData) => {
    console.log("formData is:",formData)
    
   try {
    // Prepare voucherIds
     const voucherIds = selectedVouchers.map(v => v.voucherNo);
    // Calculate total amount
    const amount = selectedVouchers.reduce((sum, v) => sum + v.price, 0);
     if (voucherIds.length === 0) {
      console.error("No vouchers available to pay!");
      return;
    }

    // Build final payload
    const payload = {
      paymentDate: new Date().toISOString().split("T")[0], // today
      amount,
      paymentMethod: formData.paymentMethod,
      notes: formData.note || "",
      reservationId: selectedVouchers[0]?.reservationId, // assuming same reservation
      voucherIds
    };

    console.log("Payload sent to API:", payload);

    // Dispatch redux thunk
    await dispatch(createPayment(payload)).unwrap();

    reset(); 
    setShowPaymentModal(false);

  } catch (err) {
    console.error(err);
  } 
};


  return {
    financeData,
    loading,
    activeStatus,
    setActiveStatus,
    selectedIds,
    handleSelectAll,
    handleCheckboxChange,
    isDeleting,
    showPaymentModal, 
    setShowPaymentModal,
    handlePaymentClick,
    selectedVouchers,
    loadingPayment,
    register,
    handleSubmit,
   handleCreatePayment
  };
};
