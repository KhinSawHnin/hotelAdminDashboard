import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  addVoucher,
  createPayment,
  fetchPaymentListById,
  fetchReservationVoucherById,
  fetchSelectedVouchers,
} from "../../stores/financeSlice";
import { useFieldArray, useForm } from "react-hook-form";
import { usePopup } from "../../common/hooks/usePopup";
import { useReservationDetail } from "./useReservationDetail";
import toast from "react-hot-toast";
import { fetchStaySegment } from "../../stores/reservationSlice";

export const useReservationVoucherList = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const addVoucherPopup = usePopup();
  const paymentPopup = usePopup();

  const handleAddVoucherPopup = (id) => {
    addVoucherPopup.open(id);
  };
  const handleAddVoucherCancel = () => {
    addVoucherPopup.close();
  };

  const handlePaymentPopup = (voucher) => {
    console.log("voucher ", voucher);
       console.log("voucher Type ", voucher.type);
    paymentPopup.open(voucher);
  };
  const handlePaymentCancel = () => {
    paymentPopup.close();
  };

  // const currentVoucher = useSelector((state) => state.finance.currentVoucher);

  //   const handlePaymentPopup = () => {
  //   paymentPopup.open();
  // };
  // const handlePaymentCancel = () => {
  //   paymentPopup.close();
  // };

  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
    reset,
    setValue,
    control,
  } = useForm({
    defaultValues: {
      payments: [{ paymentMethod: "", amount: "" }],
      incomeType: "",
    },
  });
  const { fields, append, remove } = useFieldArray({
    control,
    name: "payments",
  });
  // const payments = useWatch({ control, name: "payments" });

  // const selectedMethods = payments?.filter(p => p?.paymentMethod).map(p => p.paymentMethod) || [];

  const {
    financeData,
    loading,
    selectedVouchers,
    loadingPayment,
    totalPages,
    totalItems,
  } = useSelector((state) => state.finance);

  const { staySegments } = useSelector((state) => state.reservation);

  //     useEffect(() => {
  //   console.log("Mounted");
  // }, []);

  const { currentReservation } = useReservationDetail();
  const [activeStatus, setActiveStatus] = useState("Stay");
  const [selectedIds, setSelectedIds] = useState([]);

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

    if (activeStatus === "Stay") {
      dispatch(fetchStaySegment({ id: reservationId }));
    } else if (activeStatus === "Unpaid") {
      dispatch(fetchReservationVoucherById({ id: reservationId, page, size }));
    } else if (activeStatus === "Paid") {
      dispatch(fetchPaymentListById({ reservationId, page, size }));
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
          : [...prev, id], // check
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
      // setShowPaymentModal(true);
      paymentPopup.open();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreatePayment = async (formData) => {
    console.log("data", formData);
    const voucher = paymentPopup.popupData;

    const voucherNo = voucher.voucherNo;
   

    try {
      // const voucherIds = selectedVouchers.map(v => v.voucherNo);
      // if (!voucherIds.length) {
      //   console.error("No vouchers available to pay!");
      //   return;
      // }

      // Build paymentAmountMap
      const paymentAmountMap = {};
      formData.payments.forEach((p) => {
        if (!p.paymentMethod || !p.amount) return;
        paymentAmountMap[p.paymentMethod] =
          (paymentAmountMap[p.paymentMethod] || 0) + Number(p.amount);
      });

      // const totalVoucherAmount = selectedVouchers.reduce((sum, v) => sum + v.price, 0);
      // const totalPaymentAmount = Object.values(paymentAmountMap).reduce((sum, amt) => sum + amt, 0);

      // if (totalPaymentAmount !== totalVoucherAmount) {
      //   toast.error("Payment total must equal voucher total!");
      //   return;
      // }

      // Calculate total payment entered
      const totalPayment = Object.values(paymentAmountMap).reduce(
        (sum, amt) => sum + amt,
        0,
      );
      // Check for overpayment
      if (totalPayment > voucher.leftPrice) {
        toast.error(
          `Payment exceeds remaining amount! Left: ${voucher.leftPrice.toLocaleString()} MMK`,
        );
        return; // Stop submission
      }

      const payload = {
        ...formData,
        paymentDate: new Date().toISOString().split("T")[0],
        paymentAmountMap,
        // incomeType: formData.incomeType,
        incomeType:  voucher.type,
        notes: formData.note || "",
        reservationId: currentReservation?.id,
        voucherId: voucherNo,
      };
      // console.log("payload",payload)

      await dispatch(createPayment(payload)).unwrap();
      setSelectedIds([]);
      reset();
      dispatch(fetchReservationVoucherById({ id, page, size }));
      paymentPopup.close();
    } catch (err) {
      toast.error(err.message);
      console.error(err);
    }
  };

  useEffect(() => {
    if (selectedVouchers.length > 0) {
      // if multiple vouchers, take first voucher's type
      setValue("incomeType", selectedVouchers[0].type);
    } else {
      setValue("incomeType", ""); // reset if none selected
    }
  }, [selectedVouchers, setValue]);

  const handelAddVoucher = async (data) => {
    // console.log("data",data)
    try {
      const newAddVoucher = {
        ...data,
        reservationId: id,
        price: parseInt(data.price || 0, 10),
        discount: parseInt(data.discount || 0, 10),
      };
      await dispatch(addVoucher(newAddVoucher)).unwrap();

      dispatch(fetchReservationVoucherById({ id, page, size }));
      setActiveStatus("Unpaid");
      addVoucherPopup.close();
    } catch (error) {
      console.error("Registration error:", error);
    }
  };

  return {
    staySegments,
    financeData,
    handleTabChange,
    loading,
    activeStatus,
    setActiveStatus,
    selectedIds,
    handleSelectAll,
    handleCheckboxChange,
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
    paymentPopup,
    fields,
    append,
    remove,
    isSubmitting,
    errors,
    handlePaymentPopup,
    handlePaymentCancel,
  };
};
