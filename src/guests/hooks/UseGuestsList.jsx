import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteGuest,
  fetchGuest,
  guestUrl,
  searchGuest,
} from "../../stores/guestSlice";
import { useSearchParams } from "react-router-dom";
import { debounce } from "lodash";
export const useGuestList = () => {
  const dispatch = useDispatch();

  const [params, setParams] = useSearchParams();
  const [fetchUrl, setFetchUrl] = useState();
  const [searchInput, setSearchInput] = useState(params.get("query") || "");
  const searchRef = useRef();

  const { guestData, loading, error, totalPages, totalItems } = useSelector(
    (state) => state.guest
  );

  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (guestId) => {
    if (!guestId) return;

    try {
      setIsDeleting(true);
      await dispatch(deleteGuest(guestId)).unwrap();
      dispatch(fetchGuest({}));
    } catch (error) {
      console.error("Delete failed:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  useEffect(() => {
    dispatch(fetchGuest({}));
  }, [dispatch]);

  //for search

  useEffect(() => {
    const searchQuery = params.get("query") || "";
    if (searchQuery) {
      dispatch(searchGuest({ query: searchQuery }));
    } else {
      dispatch(fetchGuest({}));
    }
  }, [params, dispatch]);

  const handleSearchInput = debounce((e) => {
    const value = e.target.value;
    if (value) {
      setParams({ query: value });
      setFetchUrl(`${guestUrl}/search/?query=${value}`);
    } else {
      setParams({});
      setFetchUrl(`${guestUrl}`);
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
    setFetchUrl(`${guestUrl}`);
   
  };
  return {
    guestData,
    loading,
    error,
    totalPages,
    totalItems,
    handleDelete,
    isDeleting,
    searchRef,
    handleSearchInput,
    clearSearchInput,
    searchInput,
    params,
    handleInputChange
  };
};
