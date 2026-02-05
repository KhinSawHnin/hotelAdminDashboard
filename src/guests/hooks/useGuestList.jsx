import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteGuest,
  fetchGuest,
  guestUrl,
  searchGuest,
} from "../../stores/guestSlice";
import { useNavigate, useSearchParams } from "react-router-dom";
import { debounce } from "lodash";
import { usePopup } from "../../common/hooks/usePopup";

export const useGuestList = () => {
  const dispatch = useDispatch();
   const navigate=useNavigate();
  const [params, setParams] = useSearchParams();
  const [fetchUrl, setFetchUrl] = useState();
  const [searchInput, setSearchInput] = useState(params.get("query") || "");
  const searchRef = useRef();
  const deletePopup=usePopup();
   const authData = JSON.parse(localStorage.getItem("authData") || "{}");
  const { guestData, loading, error, totalPages, totalItems } = useSelector(
    (state) => state.guest
  );

  // console.log("guestDate",guestData)

  const [isDeleting, setIsDeleting] = useState(false);

  
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10); 


    const handleDeletePopup=(id)=>{
      //  console.log("Opening DeletePopup for id:", id);
    deletePopup.open(id);
  }
  const handleDeleteCancel=()=>{
    deletePopup.close();
  }


  const handleDelete = async (guestId) => {
    if (!guestId) return;

    try {
      setIsDeleting(true);
      await dispatch(deleteGuest(guestId)).unwrap();
      dispatch(fetchGuest({ page: 0, size: 12 }));
      deletePopup.close();
    } catch (error) {
      console.error("Delete failed:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  useEffect(() => {
    dispatch(fetchGuest({ page, size }));
  }, [dispatch,page, size]);

  //for search

    const handleSearchInput = debounce((e) => {
    const value = e.target.value;
    if (value) {
      setParams({ query: value });

      setFetchUrl(`${guestUrl}/search/?query=${value}`);
      setPage(0);
    } else {
      setParams({});
      setFetchUrl(`${guestUrl}`);
    }
  }, 1500);


  useEffect(() => {
    const searchQuery = params.get("query") || "";
    if (searchQuery) {
      dispatch(searchGuest({page,size, query: searchQuery }));
    } else {
      dispatch(fetchGuest({ page, size}));
    }
  }, [params, page, size, dispatch]);


  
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
     setPage(0)
    setFetchUrl(`${guestUrl}/list`);
   
  };

  
    useEffect(() => {
      dispatch(fetchGuest({ page, size }));
    }, [dispatch,page, size]);

  return {
    guestData,
    loading,
    error,
    handleDelete,
    isDeleting,
    searchRef,
    handleSearchInput,
    clearSearchInput,
    searchInput,
    params,
    handleInputChange,
    setPage,
    size,
    setSize,
    currentPage:page,
    totalPages,
    totalItems,
    authData,
    deletePopup,
    handleDeletePopup,
    handleDeleteCancel
  };
};
