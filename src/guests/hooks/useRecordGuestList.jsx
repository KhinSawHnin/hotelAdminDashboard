import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllGuestRecords, searchRecordGuest } from "../../stores/guestSlice";
import { useSearchParams } from "react-router-dom";
import { debounce } from "lodash";

export const useRecordGuestList = () => {
  const dispatch = useDispatch();
  const [params, setParams] = useSearchParams();
  const searchRecordRef = useRef();
  const [searchInput, setSearchInput] = useState(params.get("query") || "");

  const { recordGuestData, loading, error,  totalItemsRecords,  totalPagesRecords } = useSelector(
    (state) => state.guest
  );

  // console.log("recordGuestData",totalItemsRecords)

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  // Fetch all records initially
  useEffect(() => {
    dispatch(fetchAllGuestRecords({ page, size }));
  }, [dispatch, page, size]);

  // Search handler
  const debouncedSearch = debounce((value) => {
    if (value) {
      setParams({ query: value });
      dispatch(searchRecordGuest({ query: value, current: false, page, size }));
    } else {
      setParams({});
      dispatch(fetchAllGuestRecords({ page, size }));
    }
  }, 500);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    debouncedSearch(value);
  };

  const clearSearchInput = () => {
    setSearchInput("");
    if (searchRecordRef.current) searchRecordRef.current.value = "";
    setParams({});
    dispatch(fetchAllGuestRecords({ page, size }));
  };

  return {
    recordGuestData,
  loading,
  error,
  page,
  setPage,
  size,
  setSize,
 totalItemsRecords, 
  totalPagesRecords,
  searchRecordRef,
  params,
  handleInputChange,
  clearSearchInput
  };
};
