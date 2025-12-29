import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteReservation,
  fetchReservation,
  reservationUrl,
  searchReservation,
} from "../../stores/reservationSlice";
import { useForm } from "react-hook-form";
import { usePopup } from "../../common/hooks/usePopup";
import { useSearchParams } from "react-router-dom";
import { debounce } from "lodash";

export const useReservationList = () => {
  const dispatch = useDispatch();
  const deletePopup = usePopup();

  const { reservationData, loading, error, totalPages, totalItems } =
    useSelector((state) => state.reservation);

  //   console.log("reservationData",reservationData)

  const [isDeleting, setIsDeleting] = useState(false);
  const authData = JSON.parse(localStorage.getItem("authData") || "{}");
  
 const [params, setParams] = useSearchParams();
  const [fetchUrl, setFetchUrl] = useState();
    const [searchInput, setSearchInput] = useState(params.get("query") || "");
    const searchRef = useRef();

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  const handleDeletePopup = (id) => {
    
    deletePopup.open(id);
  };
  const handleDeleteCancel = () => {
    deletePopup.close();
  };

  const handleDelete = async (rId) => {
     
    if (!rId) return;

    try {
      setIsDeleting(true);
      await dispatch(deleteReservation(rId)).unwrap();
      dispatch(fetchReservation({ page: 0, size: 12 }));
      deletePopup.close();
    } catch (err) {
      console.error("Delete failed:", err);
    } finally {
      setIsDeleting(false);
    }
  };

  const { control } = useForm();

  useEffect(() => {
    dispatch(fetchReservation({ page, size }));
  }, [dispatch, page, size]);

     //for search
    useEffect(()=>{
    const searchQuery=params.get("query") || "";
    if(searchQuery){
      dispatch(searchReservation({query:searchQuery}));
  
    }else{
       dispatch(fetchReservation({ page, size }));
    }
    },[params,dispatch,page, size ])
  
    const handleSearchInput=debounce((e)=>{
      const value=e.target.value;
  
      // console.log("value",value)
    
      if(value){
        setParams({query:value});
        setFetchUrl(`${reservationUrl}/search/?query=${value}`)
  
      }else{
        setParams({});
        setFetchUrl(`${reservationUrl}/list`)
      }
    },1500);
  
    const handleInputChange=(e)=>{
      const value=e.target.value;
      setSearchInput(value);
      handleSearchInput(e);
    }
  
    const clearSearchInput=()=>{
      setSearchInput("");
      if (searchRef.current) {
            searchRef.current.value = "";
          }
          setParams({});
         setFetchUrl(`${reservationUrl}/list`)
    }

  return {
    reservationData,
    loading,
    error,
    totalPages,
    totalItems,
    setPage,
    size,
    setSize,
    currentPage: page,
    handleDelete,
    isDeleting,
    control,
    authData,
    deletePopup,
    handleDeletePopup,
    handleDeleteCancel,
     handleInputChange,
    clearSearchInput,
    searchInput,
    params,
    searchRef
  };
};
