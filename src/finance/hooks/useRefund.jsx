import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchRefundList } from '../../stores/financeSlice';

const useRefund = () => {
    const dispatch=useDispatch();
    const [page,setPage]=useState(0);
    const [size,setSize]=useState(10);
    const refund=useSelector((state)=>state.finance.refundList);
    const loading =useSelector((state)=>state.finance.loading);
    const totalItems=useSelector((state)=>state.finance.totalItems);
    const totalPages =useSelector((state)=>state.finance.totalPages);
    const [type,setType]=useState(null);
    const [query,setQuery]=useState(null);
    
      const [selected,setSelected]=useState(null);
    const [selectToDate,setSelectedToDate]=useState(null);
    const today = new Date();
    
    // Start of current month
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split("T")[0];
    
    // End of current month
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).toISOString().split("T")[0];
      // console.log("total pages expense",totalPages)
      const handleInputChange=(e)=>{
        const userInput=e.target.value;
        setQuery(userInput)
      }
    useEffect(()=>{
      if(selected || selectToDate){
        dispatch(fetchRefundList({page,size:10,from:selected,to:selectToDate,type,query}))
      }else{
        dispatch(fetchRefundList({page,size:10,from:startOfMonth,to:endOfMonth,type,query}))
      }
        
    },[dispatch,page,selectToDate,selected,type,query,startOfMonth,endOfMonth])
  return {
    refund,
    loading,
    totalItems,
    totalPages,
    page,size,setPage,
    setSelected,setSelectedToDate,
    setType,
    handleInputChange,
    startOfMonth,
    endOfMonth
  }
}

export default useRefund