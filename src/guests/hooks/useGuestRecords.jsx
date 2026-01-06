import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { useSearchParams } from "react-router-dom";
import { fetchAllGuestRecords, guestRecordUrl, searchRecordGuest } from "../../stores/guestSlice";
import { debounce } from "lodash";

export const useGuestRecords = () => {
 const dispatch = useDispatch();
  const [params, setParams] = useSearchParams();
  const [fetchUrl, setFetchUrl] = useState();
    const [searchInput, setSearchInput] = useState(params.get("query") || "");
    const searchRef = useRef();

 const { recordGuestData ,totalItems,totalPages, loading } = useSelector(
    (state) => state.guest
  );
console.log("recordGuestData",totalItems)
 
    const [page, setPage] = useState(0);
  const [size, setSize] = useState(10); 

   useEffect(() => {
  
    dispatch(fetchAllGuestRecords({ }));
  }, [dispatch]);


   //for search
  useEffect(()=>{
  const searchQuery=params.get("query") || "";
  if(searchQuery){
    dispatch(searchRecordGuest({query:searchQuery}));

  }else{
     dispatch(fetchAllGuestRecords({ }));
  }
  },[params,dispatch])

  const handleSearchInput=debounce((e)=>{
    const value=e.target.value;

    // console.log("value",value)
  
    if(value){
      setParams({query:value});
      setFetchUrl(`${guestRecordUrl}/search/?query=${value}`)

    }else{
      setParams({});
      setFetchUrl(`${guestRecordUrl}/list/all`)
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
        setFetchUrl(`${guestRecordUrl}/list/all`)
  }
  
  
  return {
    recordGuestData,
    loading,
    totalItems,
    totalPages,
    setPage,
    size,
    setSize,
    currentPage:page,
    handleInputChange,
    clearSearchInput,
    searchInput,
    params,
    searchRef
    
  };
};






 
