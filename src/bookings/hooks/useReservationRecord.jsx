import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchReservationRecords } from "../../stores/reservationSlice";
import { useForm } from "react-hook-form";

export const useReservationRecord = () => {
  const dispatch = useDispatch();

  const { reservationRecordData, loading, error, recordTotalPages, recordTotalItems } =
    useSelector((state) => state.reservation);

  const { control } = useForm();

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  useEffect(() => {
    dispatch(fetchReservationRecords({ page, size }));
  }, [dispatch, page, size]);

  return {
    reservationRecordData,
    loading,
    error,
    recordTotalPages,
   recordTotalItems,
    setPage,
    size,
    setSize,
    currentPage: page,
    control,
  };
};
