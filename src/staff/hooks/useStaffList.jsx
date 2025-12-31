import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteStaff, fetchStaff, fetchStaffSearch, staffUrl } from "../../stores/staffSlice";
import { debounce } from "lodash";
import {   useSearchParams } from "react-router-dom";
import { usePopup } from "../../common/hooks/usePopup";


export const useStaffList = () => {
   const dispatch = useDispatch();

   const [params, setParams]=useSearchParams();
   const [fetchUrl,setFetchUrl]=useState();
   const searchRef=useRef();
   const deletePopup=usePopup();
   const { staffData, loading, error, totalPages, totalItems } =useSelector(state => state.staff);
   

  const [isDeleting, setIsDeleting] = useState(false);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10); 
  const [currentPage,setCurrentPage]=useState(1)
 

   const handleDeletePopup=(id)=>{

    deletePopup.open(id);
  }
  const handleDeleteCancel=()=>{
    deletePopup.close();
  }

 const handleDelete=async(sId)=>{
    //   console.log("handleDelete called with id:", sId);
       if (!sId) return;

       try{
        setIsDeleting(true);
        await dispatch(deleteStaff(sId)).unwrap();
       dispatch(fetchStaff({page:currentPage-1,size: 10 }));
        deletePopup.close();
       } catch (err) {
      console.error("Delete failed:", err);
    } finally {
      setIsDeleting(false);
    }
  };

  //search

  const handleStaffSearch=debounce((e)=>{
    if(e.target.value){
      // console.log("first",e.target.value)
      setParams({query:e.target.value});
      setFetchUrl(`${staffUrl}/search?query=${e.target.value}`)
    }else{
      setParams({});
      setFetchUrl(`${staffUrl}/list`);
    }
  },1000)

  useEffect(()=>{
    const searchQuery=params.get("query");

    if(searchQuery){
      dispatch(fetchStaffSearch({page:0,size:10,query:searchQuery}));
    }else{
      dispatch(fetchStaff({ page: currentPage - 1, size: 10 }));
    }
  },[params,dispatch]);

  const clearSearch=()=>{
    searchRef.current.value="";
    setParams({});
    setCurrentPage(0)
     setFetchUrl(`${staffUrl}/list`);
  }



  useEffect(() => {
    dispatch(fetchStaff({ page, size }));
  }, [dispatch,page, size]);




  return {
    staffData,
    loading,
    error,
    handleDelete,
    isDeleting,
    setPage,
    size,
    setSize,
    currentPage:page,
    totalPages,
    totalItems,
    handleStaffSearch,
    clearSearch,
    params,
    searchRef,
    deletePopup,
    handleDeletePopup,
    handleDeleteCancel

    
  };
};
