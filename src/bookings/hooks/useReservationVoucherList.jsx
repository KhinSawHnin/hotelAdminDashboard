import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  addVoucher,
  createPayment,
  fetchPaymentDetailsById,
  fetchReservationVoucherById,
  fetchSelectedVouchers,
} from "../../stores/financeSlice";
import { useForm } from "react-hook-form";
import { usePopup } from "../../common/hooks/usePopup";
import { useReservationDetail } from "./useReservationDetail";

export const useReservationVoucherList = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const addVoucherPopup = usePopup();

  const handleAddVoucherPopup = (id) => {
    addVoucherPopup.open(id);
  };
  const handleAddVoucherCancel = () => {
    addVoucherPopup.close();
  };

  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
    reset,
  } = useForm();

  const {
    financeData,
    loading,
    selectedVouchers,
    loadingPayment,
    totalPages,
    totalItems,
  } = useSelector((state) => state.finance);

  const{currentReservation}=useReservationDetail();
const [activeStatus, setActiveStatus] = useState("Unpaid");
  const [selectedIds, setSelectedIds] = useState([]);

  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
const reservationId = currentReservation?.id;


  // Handle tab click
 const handleTabChange = (status) => {
    setActiveStatus(status);

    if (status === "Paid") {
      if (selectedIds.length === 0 && financeData?.length > 0) {
        // auto-select first voucher for Paid API if nothing selected
        setSelectedIds([financeData[0].voucherNo]);
      }
    } else {
      // switching back to Unpaid, reset selectedIds
      setSelectedIds([]);
    }
  };
  // Fetch voucher list based on reservationId and status
const fetchVoucherList = () => {
  if (!reservationId) return;

  if (activeStatus === "Unpaid") {
    dispatch(fetchReservationVoucherById({ id: reservationId, page, size }));
  } else if (activeStatus === "Paid") {
    // fetch all paid vouchers for the reservation
    dispatch( fetchPaymentDetailsById({ reservationId, page, size }));
  }
};



    useEffect(() => {
    fetchVoucherList();
  }, [reservationId, activeStatus, page, size, selectedIds]);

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
      console.error(err);
    }
  };

  const handleCreatePayment = async (formData) => {
    // console.log("formData is:", formData);

    try {
      // Prepare voucherIds
      const voucherIds = selectedVouchers.map((v) => v.voucherNo);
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
        voucherIds,
      };

      // console.log("Payload sent to API:", payload);

      // Dispatch redux thunk
      await dispatch(createPayment(payload)).unwrap();

      setSelectedIds([]);
      reset();
      setShowPaymentModal(false);

      dispatch(
        fetchReservationVoucherById({
          reservationId: selectedVouchers[0]?.reservationId,
          page,
          size,
        })
      );
      navigate(`/dashboard/reservation`);
    } catch (err) {
      console.error(err);
    }
  };

  const handelAddVoucher = async (data) => {
    try {
      const newAddVoucher = {
        ...data,
        reservationId: id,
        price: parseInt(data.price || 0, 10),
      };
      await dispatch(addVoucher(newAddVoucher)).unwrap();
      
        dispatch(fetchReservationVoucherById({  id, page, size }));
     
      addVoucherPopup.close();
    } catch (error) {
      console.error("Registration error:", error);
    }
  };

  return {
    financeData,
    handleTabChange,
    loading,
    activeStatus,
    setActiveStatus,
    selectedIds,
    handleSelectAll,
    handleCheckboxChange,
    showPaymentModal,
    setShowPaymentModal,
    handlePaymentClick,
    selectedVouchers,
    loadingPayment,
    register,
    handleSubmit,
    handleCreatePayment,
    setPage,
    size,
    setSize,
    currentPage: page,
    totalPages,
    totalItems,
    handleAddVoucherPopup,
    handleAddVoucherCancel,
    addVoucherPopup,
    handelAddVoucher,

  };
};
