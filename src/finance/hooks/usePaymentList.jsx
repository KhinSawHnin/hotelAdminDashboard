import React, { useEffect,useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPayment } from '../../stores/paymentSlice';

const usePaymentList = () => {
  const dispatch = useDispatch();
   const [size, setSize] = useState(10); 
    const [page, setPage] = useState(0);
  const paymentList = useSelector((state) => state.payment.paymentList || []);
  // console.log("payment ",paymentList)
  const totalItems=useSelector((state)=>state.payment.totalItems);
  const totalPages =useSelector((state)=>state.payment.totalPages);
  const loading = useSelector((state) => state.payment.loading);
  const error = useSelector((state) => state.payment.error);
  useEffect(() => {
    dispatch(fetchPayment({page:page,size:10}));
  },[dispatch,page,size])
  return {
    paymentList,
    loading,
    error,
    totalItems,
    totalPages,
    page,
    setPage,
    size
  }
}

export default usePaymentList