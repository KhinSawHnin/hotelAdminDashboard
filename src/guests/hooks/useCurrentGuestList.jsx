import { useEffect,  useRef,  useState} from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentGuests, guestRecordUrl, searchRecordGuest } from "../../stores/guestSlice";
import { useSearchParams } from "react-router-dom";
import { debounce } from "lodash";


export const useCurrentGuestList = () => {
  
  const dispatch = useDispatch();
  const [params, setParams] = useSearchParams();
  const [fetchUrl, setFetchUrl] = useState();
  const [searchInput, setSearchInput] = useState(params.get("query") || "");
    const searchRef = useRef();

  const { currentGuestData, loading, error, totalItems, totalPages } = useSelector(
    (state) => state.guest
  );

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10); 

   useEffect(() => {
    dispatch(fetchCurrentGuests({}));
    
  }, [dispatch]);

  //for search
  useEffect(()=>{
  const searchQuery=params.get("query") || "";
  if(searchQuery){
    dispatch(searchRecordGuest({query:searchQuery}));

  }else{
     dispatch(fetchCurrentGuests({}));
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
      setFetchUrl(`${guestRecordUrl}/list/current`)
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
        setFetchUrl(`${guestRecordUrl}/list/current`)
  }
  
 
  
  return {
    currentGuestData,
    loading,
    error,
    setPage,
    size,
    setSize,
    currentPage:page,
    totalItems,
    totalPages,
    searchRef,
    params,
    handleInputChange,
    clearSearchInput
    
   
  };
};
