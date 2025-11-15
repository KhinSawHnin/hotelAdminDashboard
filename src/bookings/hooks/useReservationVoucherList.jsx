import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchReservationVoucherById, fetchSelectedVouchers } from "../../stores/financeSlice";

export const useReservationVoucherList = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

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
    loadingPayment
  };
};
