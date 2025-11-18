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
    useEffect(()=>{
        dispatch(fetchRefundList({page:page,size:10}))
    },[dispatch,page,size])
  return {
    refund,
    loading,
    totalItems,
    totalPages,
    page,size,setPage
  }
}

export default useRefund