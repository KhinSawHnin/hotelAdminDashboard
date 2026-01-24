import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchBalanceSheet } from '../../stores/financeSlice';

const useBalanceSheet = () => {
    const dispatch =useDispatch();

const [selected,setSelected]=useState(null);
const [selectToDate,setSelectedToDate]=useState(null);
console.log("from",selected);
console.log("to",selectToDate)
    const balanceSheet = useSelector((state)=>state.finance.balanceSheet || []);
    const loading =useSelector((state)=>state.finance.loading);
    useEffect(()=>{
     if(selected || selectToDate){
        dispatch(fetchBalanceSheet({from:selected,to:selectToDate}))
     }
      
      
        
    },[dispatch,selected,selectToDate])
  return {
    balanceSheet,
    loading,
    // monthYearList,
    selected,
    setSelected,
    
    setSelectedToDate
  }
}

export default useBalanceSheet