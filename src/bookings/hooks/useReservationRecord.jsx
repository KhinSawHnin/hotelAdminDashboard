import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchReservationRecords,
  searchRecordReservation,
} from "../../stores/reservationSlice";
import { useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import { debounce } from "lodash";

export const useReservationRecord = () => {
  const dispatch = useDispatch();

  const [params, setParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState(params.get("query") || "");
  const searchRef = useRef();

  const {
    reservationRecordData,
    loading,
    error,
    recordTotalPages,
    recordTotalItems,
  } = useSelector((state) => state.reservation);

  const { control } = useForm();

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  useEffect(() => {
    dispatch(fetchReservationRecords({ page, size }));
  }, [dispatch, page, size]);

  // for search
  useEffect(() => {
    const searchQuery = params.get("query") || "";
    if (searchQuery) {
      dispatch(searchRecordReservation({ query: searchQuery }));
    } else {
      dispatch(fetchReservationRecords({ page, size }));
    }
  }, [params, dispatch, page, size]);

  const handleSearchInput = debounce((e) => {
    const value = e.target.value;

    // console.log("value",value)

    if (value) {
      setParams({ query: value });
      dispatch(
        searchRecordReservation({ query: value, status: false, page, size })
      );
    } else {
      setParams({});
      dispatch(fetchReservationRecords({ page, size }));
    }
  }, 1500);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    handleSearchInput(e);
  };

  const clearSearchInput = () => {
    setSearchInput("");
    if (searchRef.current) {
      searchRef.current.value = "";
    }
    setParams({});
    dispatch(fetchReservationRecords({ page, size }));
  };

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
    searchRef,
    params,
    handleInputChange,
    clearSearchInput,
  };
};
