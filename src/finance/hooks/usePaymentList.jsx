import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPayment } from '../../stores/paymentSlice';

const usePaymentList = () => {
  const dispatch = useDispatch();
  const paymentList = useSelector((state) => state.payment.paymentList || []);
  const loading = useSelector((state) => state.payment.loading);
  const error = useSelector((state) => state.payment.error);
  useEffect(() => {
    dispatch(fetchPayment({}));
  },[dispatch])
  return {
    paymentList,
    loading,
    error,
  }
}

export default usePaymentList