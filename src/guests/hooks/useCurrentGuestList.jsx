import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentGuests, searchCurrentGuest } from "../../stores/guestSlice";
import { useSearchParams } from "react-router-dom";
import { debounce } from "lodash";

export const useCurrentGuestList = () => {
  const dispatch = useDispatch();
  const [params, setParams] = useSearchParams();
  const searchRef = useRef();
  const [searchInput, setSearchInput] = useState(params.get("query") || "");

  const { currentGuestData, loading, error, totalItemsCurrent, totalPagesCurrent } = useSelector(
    (state) => state.guest
  );

    // console.log("currentGuestData",totalItemsCurrent)

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  // Fetch current guests initially
  useEffect(() => {
    dispatch(fetchCurrentGuests({ page, size }));
  }, [dispatch, page, size]);

  // Search handler
  const debouncedSearch = debounce((value) => {
    if (value) {
      setParams({ query: value });
      dispatch(searchCurrentGuest({ query: value, current: true, page, size }));
    } else {
      setParams({});
      dispatch(fetchCurrentGuests({ page, size }));
    }
  }, 500);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    debouncedSearch(value);
  };

  const clearSearchInput = () => {
    setSearchInput("");
    if (searchRef.current) searchRef.current.value = "";
    setParams({});
    dispatch(fetchCurrentGuests({ page, size }));
  };

  return {
  currentGuestData,
  loading,
  error,
  page,
  setPage,
  size,
  setSize,
  totalItemsCurrent,
   totalPagesCurrent,
  searchRef,
  params,
  handleInputChange,
  clearSearchInput
  };
};

