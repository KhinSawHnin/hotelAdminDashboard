import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchBalanceSheet } from '../../stores/financeSlice';

const useBalanceSheet = () => {
    const dispatch =useDispatch();
  //   const months = [
  //   "January", "February", "March", "April", "May", "June",
  //   "July", "August", "September", "October", "November", "December"
  // ];
const [selected,setSelected]=useState(new Date().toISOString().split("T")[0]);
const today = new Date().toISOString().split("T")[0];

  const currentMonth =today.split("-")[1];
  const currentYear =today.split("-")[0]
  console.log("month",selected.split("-")[0])
  // const currentMonth =today.getMonth();
  // const currentYear =today.getFullYear();
  // const [selected, setSelected] = useState(
  //   `${currentMonth + 1},${currentYear}`
  // );
//   console.log("selected item",selected)
//  const month=selected?.split(",")[0];
//  const year =selected?.split(",")[1];
//  console.log("month",month)
  // const generateMonthYearList =()=>{
  //   const list =[];
  //   for (let i=0; i <= 12; i++){
  //       const date =new Date(currentYear, currentMonth + i, 1);
  //       const monthName=months[date.getMonth()];
  //       list.push({
  //           value: `${date.getMonth() +1},${date.getFullYear()}`,
  //           label: `${monthName},${date.getFullYear()}`
  //       });                  
  //   }
  //   return list
  // }
  //   const monthYearList =generateMonthYearList();
    const balanceSheet = useSelector((state)=>state.finance.balanceSheet || []);
    const loading =useSelector((state)=>state.finance.loading);
    useEffect(()=>{
      if (selected) {
        const [year, month] = selected.split("-");

        dispatch(fetchBalanceSheet({month,year}))
      }else{
      dispatch(fetchBalanceSheet({month:currentMonth,year:currentYear}))
      }
        
    },[dispatch,selected,currentMonth,currentYear])
  return {
    balanceSheet,
    loading,
    // monthYearList,
    selected,
    setSelected,
    today
  }
}

export default useBalanceSheet