import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { balanceReport, fetchBalanceSheet } from '../../stores/financeSlice';

const useBalanceSheet = () => {
    const dispatch =useDispatch();

const [selected,setSelected]=useState(null);
const [selectToDate,setSelectedToDate]=useState(null);
console.log("from",selected);
console.log("to",selectToDate)
const today = new Date();

// Start of current month
const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split("T")[0];

// End of current month
const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).toISOString().split("T")[0];
    const balanceSheet = useSelector((state)=>state.finance. balanceReport || []);
    const loading =useSelector((state)=>state.finance.loading);
    useEffect(()=>{
     if(selected || selectToDate){
        dispatch(balanceReport({from:selected,to:selectToDate}))
     }else {
      dispatch(balanceReport({from:startOfMonth,to:endOfMonth}))
     }
  
    },[dispatch,selected,selectToDate,startOfMonth,endOfMonth])
  return {
    balanceSheet,
    loading,
    // monthYearList,
    selected,
    selectToDate,
    setSelected,
    startOfMonth,
    endOfMonth,
    setSelectedToDate
  }
}

export default useBalanceSheet