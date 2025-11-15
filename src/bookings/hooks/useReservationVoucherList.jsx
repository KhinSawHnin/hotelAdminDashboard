import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchReservationVoucherById } from "../../stores/financeSlice";

export const useReservationVoucherList = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { financeData, loading } = useSelector((state) => state.finance);

  const [activeStatus, setActiveStatus] = useState("Unpaid");
  const [selectedIds, setSelectedIds] = useState([]);

  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    dispatch(fetchReservationVoucherById({ reservationId: id }));
  }, [dispatch, id]);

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

  return {
    financeData,
    loading,
    activeStatus,
    setActiveStatus,
    selectedIds,
    handleSelectAll,
    handleCheckboxChange,
    isDeleting,
  };
};
