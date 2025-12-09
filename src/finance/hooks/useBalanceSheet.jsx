import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchBalanceSheet } from '../../stores/financeSlice';

const useBalanceSheet = () => {
    const dispatch =useDispatch();
    const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const today = new Date();
  const currentMonth =today.getMonth();
  const currentYear =today.getFullYear();
  const [selected, setSelected] = useState(
    `${currentMonth + 1},${currentYear}`
  );
//   console.log("selected item",selected)
 const month=selected?.split(",")[0];
 const year =selected?.split(",")[1];
//  console.log("month",month)
  const generateMonthYearList =()=>{
    const list =[];
    for (let i=0; i <= 12; i++){
        const date =new Date(currentYear, currentMonth + i, 1);
        const monthName=months[date.getMonth()];
        list.push({
            value: `${date.getMonth() +1},${date.getFullYear()}`,
            label: `${monthName},${date.getFullYear()}`
        });                  
    }
    return list
  }
    const monthYearList =generateMonthYearList();
    const balanceSheet = useSelector((state)=>state.finance.balanceSheet || []);
    const loading =useSelector((state)=>state.finance.loading);
    useEffect(()=>{
        dispatch(fetchBalanceSheet({month,year}))
    },[dispatch,month,year])
  return {
    balanceSheet,
    loading,
    monthYearList,
    selected,
    setSelected
  }
}

export default useBalanceSheet